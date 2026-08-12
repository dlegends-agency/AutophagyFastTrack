import { useEffect, useId, useRef, useState } from 'react'
import './CustomSelect.css'

export default function CustomSelect({
  id,
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  required = false,
  name,
}) {
  const [open, setOpen] = useState(false)
  const [focusedIndex, setFocusedIndex] = useState(-1)
  const rootRef = useRef(null)
  const listId = useId()

  const selectableOptions = options.filter((option) => !option.disabled)
  const selectedOption = options.find((option) => option.value === value)

  useEffect(() => {
    function handlePointerDown(event) {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    return () => document.removeEventListener('mousedown', handlePointerDown)
  }, [])

  function selectOption(option) {
    if (option.disabled) return
    onChange(option.value)
    setOpen(false)
    setFocusedIndex(-1)
  }

  function handleKeyDown(event) {
    if (!open) {
      if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        setOpen(true)
        setFocusedIndex(Math.max(0, selectableOptions.findIndex((opt) => opt.value === value)))
      }
      return
    }

    if (event.key === 'Escape') {
      setOpen(false)
      setFocusedIndex(-1)
      return
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setFocusedIndex((current) => Math.min(current + 1, selectableOptions.length - 1))
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setFocusedIndex((current) => Math.max(current - 1, 0))
    }

    if (event.key === 'Enter' && focusedIndex >= 0) {
      event.preventDefault()
      selectOption(selectableOptions[focusedIndex])
    }
  }

  return (
    <div className="custom-select" ref={rootRef}>
      <select
        className="custom-select-native"
        id={id}
        name={name}
        value={value}
        required={required}
        tabIndex={-1}
        aria-hidden="true"
        onChange={() => {}}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>

      <button
        type="button"
        className={`custom-select-trigger${open ? ' open' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={handleKeyDown}
      >
        <span className={selectedOption ? '' : 'is-placeholder'}>
          {selectedOption?.label || placeholder}
        </span>
        <svg className="custom-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul className="custom-select-menu" id={listId} role="listbox">
          {options.map((option) => {
            const selectableIndex = selectableOptions.indexOf(option)
            return (
              <li
                key={option.value || option.label}
                role="option"
                aria-selected={value === option.value}
                className={[
                  'custom-select-option',
                  option.disabled ? 'disabled' : '',
                  value === option.value ? 'selected' : '',
                  selectableIndex === focusedIndex ? 'focused' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onMouseEnter={() => {
                  if (!option.disabled) setFocusedIndex(selectableIndex)
                }}
                onClick={() => selectOption(option)}
              >
                {option.label}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
