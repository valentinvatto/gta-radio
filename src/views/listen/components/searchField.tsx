import { Search, X } from 'lucide-react';
import { useEffect, useRef, type SubmitEvent } from 'react';
import { IconButton } from '@/components/iconButton';

// Constants
const KEEPS_ITS_KEYS = 'input:not([type="range"]), textarea, select, [contenteditable], dialog, [role="dialog"]';

interface Props {
	value: string;
	onChange: (value: string) => void;
}

export function SearchField({ value, onChange }: Props) {
	const inputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		function handleKeyDown(event: KeyboardEvent) {
			if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
			if (event.target instanceof Element && event.target.closest(KEEPS_ITS_KEYS)) return;

			event.preventDefault();
			inputRef.current?.focus();
		}

		window.addEventListener('keydown', handleKeyDown);

		return () => window.removeEventListener('keydown', handleKeyDown);
	}, []);

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		inputRef.current?.blur(); // The results are already there: this puts a phone's keyboard away.
	}

	function handleClear() {
		onChange('');
		inputRef.current?.focus();
	}

	return (
		<form role="search" className="search-field" onSubmit={handleSubmit}>
			<Search className="search-field__icon" aria-hidden="true" />
			<input
				ref={inputRef}
				type="search"
				className="input search-field__input"
				aria-label="Search all stations"
				aria-keyshortcuts="/"
				placeholder="Search all stations"
				autoComplete="off"
				spellCheck={false}
				enterKeyHint="search"
				value={value}
				onChange={(event) => onChange(event.target.value)}
			/>
			{value ? (
				<IconButton icon={X} label="Clear the search" className="search-field__clear" onClick={handleClear} />
			) : (
				<kbd className="search-field__key" aria-hidden="true">
					/
				</kbd>
			)}
		</form>
	);
}
