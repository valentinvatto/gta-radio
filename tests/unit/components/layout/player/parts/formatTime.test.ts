import { describe, expect, it } from 'vitest';
import { formatTime } from '@/components/layout/player/parts/formatTime';

describe('formatTime', () => {
	it('shows hours only from an hour on, and keeps two digits after each colon', () => {
		expect(formatTime(0)).toBe('0:00');
		expect(formatTime(245.9)).toBe('4:05');
		expect(formatTime(3599.9)).toBe('59:59');
		expect(formatTime(3600)).toBe('1:00:00');
		expect(formatTime(3845)).toBe('1:04:05');
	});
});
