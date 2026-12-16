/** Demo/localStorage store implementation */

import type { BookingStore, BookingUpdate, SlotAvailability, Booking, BookingSummary, BookingStatus } from '../types';
import { generateToken } from '../utils/validation';
import { sortBookings } from '../utils/date';
import { TIME_SLOTS } from '../utils/booking-config';

const STORAGE_KEY = 'barbearia-sheik-bookings';
const MAX_PER_SLOT = 2;

interface StoredBooking extends Booking {}

function loadBookings(): StoredBooking[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveBookings(bookings: StoredBooking[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

function slotFullError(): Error {
  const error = new Error('Slot full') as any;
  error.code = 'SLOT_FULL';
  return error;
}

export class DemoStore implements BookingStore {
  private bookings: StoredBooking[] = [];

  async init(): Promise<void> {
    // Always re-read from localStorage: another tab (client booking or another
    // admin tab) may have written newer data since this instance started.
    this.bookings = loadBookings();
  }

  isConfigured(): boolean {
    return true;
  }

  getMode(): 'demo' | 'firebase' | 'sheets' {
    return 'demo';
  }

  async getSlotAvailability(date: string): Promise<SlotAvailability> {
    await this.init();
    
    const availability: SlotAvailability = {};
    const dayBookings = this.bookings.filter(b => b.date === date && b.status === 'confirmed');
    
    const allSlots = new Set<string>();
    dayBookings.forEach(b => allSlots.add(b.time));
    TIME_SLOTS.forEach(s => allSlots.add(s));
    
    for (const time of allSlots) {
      const slotBookings = dayBookings.filter(b => b.time === time);
      availability[time] = {
        seat1: slotBookings.find(b => b.seat === 1)?.id || null,
        seat2: slotBookings.find(b => b.seat === 2)?.id || null,
      };
    }
    
    return availability;
  }

  async createBooking(data: Omit<Booking, 'id' | 'cancelToken' | 'seat' | 'createdAt' | 'updatedAt' | 'status'>): Promise<Booking> {
    await this.init();
    
    const existing = this.bookings.filter(
      b => b.date === data.date && b.time === data.time && b.status === 'confirmed'
    );
    
    if (existing.length >= MAX_PER_SLOT) {
      throw slotFullError();
    }
    
    const usedSeats = new Set(existing.map(b => b.seat));
    const seat: 1 | 2 = !usedSeats.has(1) ? 1 : 2;
    
    const now = new Date().toISOString();
    const booking: StoredBooking = {
      ...data,
      id: generateToken(),
      cancelToken: generateToken(),
      seat,
      status: 'confirmed',
      createdAt: now,
      updatedAt: now,
    };
    
    this.bookings.push(booking);
    saveBookings(this.bookings);
    
    return booking;
  }

  async getBooking(id: string): Promise<Booking | null> {
    await this.init();
    return this.bookings.find(b => b.id === id) || null;
  }

  async getBookingByCancelToken(token: string): Promise<Booking | null> {
    await this.init();
    return this.bookings.find(b => b.cancelToken === token) || null;
  }

  async cancelBooking(id: string, token: string): Promise<boolean> {
    await this.init();
    const index = this.bookings.findIndex(b => b.id === id && b.cancelToken === token);
    if (index === -1) return false;
    
    this.bookings[index] = {
      ...this.bookings[index],
      status: 'cancelled',
      updatedAt: new Date().toISOString(),
    };
    saveBookings(this.bookings);
    return true;
  }

  async updateBooking(id: string, data: BookingUpdate): Promise<boolean> {
    await this.init();
    const index = this.bookings.findIndex(b => b.id === id);
    if (index === -1) return false;

    const current = this.bookings[index];
    const nextDate = data.date ?? current.date;
    const nextTime = data.time ?? current.time;
    const nextStatus = data.status ?? current.status;

    let seat = current.seat;
    const movesSlot = nextDate !== current.date || nextTime !== current.time;
    const activating = nextStatus === 'confirmed' && current.status !== 'confirmed';

    // Validate capacity whenever the booking will occupy a seat in a different slot
    // or when a cancelled booking is being reactivated.
    if (nextStatus === 'confirmed' && (movesSlot || activating)) {
      const others = this.bookings.filter(
        b => b.id !== id && b.date === nextDate && b.time === nextTime && b.status === 'confirmed'
      );
      if (others.length >= MAX_PER_SLOT) {
        throw slotFullError();
      }
      const usedSeats = new Set(others.map(b => b.seat));
      seat = !usedSeats.has(1) ? 1 : 2;
    }

    this.bookings[index] = {
      ...current,
      ...data,
      seat,
      updatedAt: new Date().toISOString(),
    };
    saveBookings(this.bookings);
    return true;
  }

  async updateBookingStatus(id: string, status: BookingStatus): Promise<boolean> {
    return this.updateBooking(id, { status });
  }

  async getBookings(startDate?: string, endDate?: string): Promise<Booking[]> {
    await this.init();
    let result = [...this.bookings];
    
    if (startDate) {
      result = result.filter(b => b.date >= startDate);
    }
    if (endDate) {
      result = result.filter(b => b.date <= endDate);
    }
    
    return sortBookings(result);
  }

  async getSummary(startDate?: string, endDate?: string): Promise<BookingSummary> {
    const bookings = await this.getBookings(startDate, endDate);
    
    const summary: BookingSummary = {
      total: bookings.length,
      confirmed: 0,
      cancelled: 0,
      completed: 0,
      no_show: 0,
      byService: {},
    };
    
    for (const booking of bookings) {
      summary[booking.status]++;
      summary.byService[booking.service] = (summary.byService[booking.service] || 0) + 1;
    }
    
    return summary;
  }

  async deleteBooking(id: string): Promise<boolean> {
    await this.init();
    const index = this.bookings.findIndex(b => b.id === id);
    if (index === -1) return false;
    
    this.bookings.splice(index, 1);
    saveBookings(this.bookings);
    return true;
  }

  /** Clear all data (for testing) */
  async clearAll(): Promise<void> {
    this.bookings = [];
    saveBookings([]);
  }
}

export const demoStore = new DemoStore();