import { computed, ref, type Ref } from 'vue'

// Data formatting utilities
export interface FormatOptions {
  /** Number of decimal places */
  decimals?: number
  /** Thousands separator */
  thousandsSeparator?: string
  /** Decimal separator */
  decimalSeparator?: string
  /** Currency symbol */
  currency?: string
  /** Currency position */
  currencyPosition?: 'before' | 'after'
  /** Whether to show absolute value */
  absolute?: boolean
}

export interface DateFormatOptions {
  /** Date format string */
  format?: string
  /** Whether to show time */
  includeTime?: boolean
  /** Time format */
  timeFormat?: '12h' | '24h'
  /** Whether to show relative time */
  relative?: boolean
  /** Locale for formatting */
  locale?: string
}

export interface SortOptions {
  /** Sort direction */
  direction?: 'asc' | 'desc'
  /** Sort key */
  key?: string
  /** Custom sort function */
  sortFn?: (a: any, b: any) => number
  /** Whether to sort null/undefined values first */
  nullsFirst?: boolean
}

export interface FilterOptions {
  /** Filter value */
  value?: any
  /** Filter operator */
  operator?: 'equals' | 'contains' | 'starts-with' | 'ends-with' | 'greater-than' | 'less-than' | 'between'
  /** Case sensitivity */
  caseSensitive?: boolean
  /** Custom filter function */
  filterFn?: (item: any) => boolean
}

export interface PaginationOptions {
  /** Current page */
  page?: number
  /** Items per page */
  perPage?: number
  /** Total items */
  total?: number
  /** Whether to show page numbers */
  showPageNumbers?: boolean
  /** Maximum page numbers to show */
  maxPageNumbers?: number
}

/**
 * Format number with various options
 */
export function formatNumber(value: number, options: FormatOptions = {}): string {
  const {
    decimals = 2,
    thousandsSeparator = ',',
    decimalSeparator = '.',
    currency = '',
    currencyPosition = 'before',
    absolute = false
  } = options

  const num = absolute ? Math.abs(value) : value

  // Format decimals
  const formattedNum = num.toFixed(decimals)

  // Add thousands separator
  const [integerPart, decimalPart] = formattedNum.split('.')
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, thousandsSeparator)

  let result = decimalPart ? `${formattedInteger}${decimalSeparator}${decimalPart}` : formattedInteger

  // Add currency
  if (currency) {
    result = currencyPosition === 'before' ? `${currency}${result}` : `${result}${currency}`
  }

  return result
}

/**
 * Format date with various options
 */
export function formatDate(date: Date | string | number, options: DateFormatOptions = {}): string {
  const {
    format = 'MMM DD, YYYY',
    includeTime = false,
    timeFormat = '12h',
    relative = false,
    locale = 'en-US'
  } = options

  const dateObj = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date

  if (relative) {
    return formatRelativeTime(dateObj, locale)
  }

  let formatStr = format

  if (includeTime) {
    formatStr += ` ${timeFormat === '12h' ? 'hh:mm A' : 'HH:mm'}`
  }

  return new Intl.DateTimeFormat(locale, {
    year: format.includes('YYYY') ? 'numeric' : undefined,
    month: format.includes('MMM') ? 'short' : format.includes('MM') ? '2-digit' : 'numeric',
    day: format.includes('DD') ? '2-digit' : 'numeric',
    hour: includeTime ? (timeFormat === '12h' ? 'numeric' : '2-digit') : undefined,
    minute: includeTime ? '2-digit' : undefined,
    hour12: includeTime && timeFormat === '12h'
  }).format(dateObj)
}

/**
 * Format relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(date: Date, locale: string = 'en-US'): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const absDiff = Math.abs(diff)
  const seconds = Math.floor(absDiff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  const weeks = Math.floor(days / 7)
  const months = Math.floor(days / 30)
  const years = Math.floor(days / 365)

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })

  if (seconds < 60) {
    return rtf.format(-Math.floor(diff / 1000), 'second')
  } else if (minutes < 60) {
    return rtf.format(-Math.floor(diff / (1000 * 60)), 'minute')
  } else if (hours < 24) {
    return rtf.format(-Math.floor(diff / (1000 * 60 * 60)), 'hour')
  } else if (days < 7) {
    return rtf.format(-Math.floor(diff / (1000 * 60 * 60 * 24)), 'day')
  } else if (weeks < 4) {
    return rtf.format(-Math.floor(diff / (1000 * 60 * 60 * 24 * 7)), 'week')
  } else if (months < 12) {
    return rtf.format(-Math.floor(diff / (1000 * 60 * 60 * 24 * 30)), 'month')
  } else {
    return rtf.format(-Math.floor(diff / (1000 * 60 * 60 * 24 * 365)), 'year')
  }
}

/**
 * Format file size
 */
export function formatFileSize(bytes: number, decimals: number = 2): string {
  if (bytes === 0) return '0 Bytes'

  const k = 1024
  const dm = decimals < 0 ? 0 : decimals
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']

  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`
}

/**
 * Format percentage
 */
export function formatPercentage(value: number, total: number, decimals: number = 1): string {
  if (total === 0) return '0%'
  const percentage = (value / total) * 100
  return `${percentage.toFixed(decimals)}%`
}

/**
 * Sort array of objects
 */
export function sortData<T>(data: T[], options: SortOptions = {}): T[] {
  const {
    direction = 'asc',
    key,
    sortFn,
    nullsFirst = false
  } = options

  return [...data].sort((a, b) => {
    if (sortFn) {
      return sortFn(a, b)
    }

    let aValue: any, bValue: any

    if (key) {
      aValue = a[key]
      bValue = b[key]
    } else {
      aValue = a
      bValue = b
    }

    // Handle null/undefined values
    if (aValue == null || bValue == null) {
      if (nullsFirst) {
        return aValue == null ? -1 : 1
      } else {
        return aValue == null ? 1 : -1
      }
    }

    // Handle different data types
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return direction === 'asc'
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue)
    }

    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return direction === 'asc' ? aValue - bValue : bValue - aValue
    }

    if (aValue instanceof Date && bValue instanceof Date) {
      return direction === 'asc'
        ? aValue.getTime() - bValue.getTime()
        : bValue.getTime() - aValue.getTime()
    }

    // Default to string comparison
    const aStr = String(aValue)
    const bStr = String(bValue)
    return direction === 'asc'
      ? aStr.localeCompare(bStr)
      : bStr.localeCompare(aStr)
  })
}

/**
 * Filter array of objects
 */
export function filterData<T>(data: T[], options: FilterOptions = {}): T[] {
  const {
    value,
    operator = 'equals',
    caseSensitive = false,
    filterFn
  } = options

  if (filterFn) {
    return data.filter(filterFn)
  }

  if (value === undefined || value === null || value === '') {
    return data
  }

  const searchValue = caseSensitive ? String(value) : String(value).toLowerCase()

  return data.filter(item => {
    if (operator === 'equals') {
      const itemValue = caseSensitive ? String(item) : String(item).toLowerCase()
      return itemValue === searchValue
    }

    if (operator === 'contains') {
      const itemValue = caseSensitive ? String(item) : String(item).toLowerCase()
      return itemValue.includes(searchValue)
    }

    if (operator === 'starts-with') {
      const itemValue = caseSensitive ? String(item) : String(item).toLowerCase()
      return itemValue.startsWith(searchValue)
    }

    if (operator === 'ends-with') {
      const itemValue = caseSensitive ? String(item) : String(item).toLowerCase()
      return itemValue.endsWith(searchValue)
    }

    if (operator === 'greater-than') {
      return Number(item) > Number(value)
    }

    if (operator === 'less-than') {
      return Number(item) < Number(value)
    }

    if (operator === 'between') {
      if (Array.isArray(value) && value.length === 2) {
        const num = Number(item)
        return num >= value[0] && num <= value[1]
      }
      return false
    }

    return false
  })
}

/**
 * Paginate array
 */
export function paginateData<T>(data: T[], options: PaginationOptions = {}): {
  paginatedData: T[]
  totalPages: number
  currentPage: number
  pageNumbers: number[]
} {
  const {
    page = 1,
    perPage = 10,
    total = data.length,
    showPageNumbers = true,
    maxPageNumbers = 5
  } = options

  const totalPages = Math.ceil(total / perPage)
  const currentPageNum = Math.max(1, Math.min(page, totalPages))
  const startIndex = (currentPageNum - 1) * perPage
  const endIndex = Math.min(startIndex + perPage, data.length)

  const paginatedData = data.slice(startIndex, endIndex)

  // Generate page numbers for pagination
  let pageNumbers: number[] = []

  if (showPageNumbers) {
    if (totalPages <= maxPageNumbers) {
      pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1)
    } else {
      const halfMax = Math.floor(maxPageNumbers / 2)
      let startPage = currentPageNum - halfMax
      let endPage = currentPageNum + halfMax

      if (startPage < 1) {
        startPage = 1
        endPage = maxPageNumbers
      }

      if (endPage > totalPages) {
        endPage = totalPages
        startPage = totalPages - maxPageNumbers + 1
      }

      pageNumbers = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i)
    }
  }

  return {
    paginatedData,
    totalPages,
    currentPage: currentPageNum,
    pageNumbers
  }
}

/**
 * Search in array of objects
 */
export function searchData<T>(data: T[], query: string, searchFields?: (keyof T)[]): T[] {
  if (!query.trim()) return data

  const searchQuery = query.toLowerCase().trim()

  return data.filter(item => {
    if (searchFields && searchFields.length > 0) {
      return searchFields.some(field => {
        const value = item[field]
        if (value == null) return false
        return String(value).toLowerCase().includes(searchQuery)
      })
    }

    // Search in all fields
    return Object.values(item).some(value => {
      if (value == null) return false
      return String(value).toLowerCase().includes(searchQuery)
    })
  })
}

/**
 * Group array by key
 */
export function groupData<T>(data: T[], key: keyof T): Record<string, T[]> {
  return data.reduce((groups, item) => {
    const groupKey = String(item[key])
    if (!groups[groupKey]) {
      groups[groupKey] = []
    }
    groups[groupKey].push(item)
    return groups
  }, {} as Record<string, T[]>)
}

/**
 * Calculate statistics for numeric data
 */
export function calculateStats(data: number[]): {
  count: number
  sum: number
  average: number
  min: number
  max: number
  median: number
  mode: number | null
  standardDeviation: number
} {
  if (data.length === 0) {
    return {
      count: 0,
      sum: 0,
      average: 0,
      min: 0,
      max: 0,
      median: 0,
      mode: null,
      standardDeviation: 0
    }
  }

  const sortedData = [...data].sort((a, b) => a - b)
  const sum = data.reduce((acc, val) => acc + val, 0)
  const average = sum / data.length
  const min = sortedData[0]
  const max = sortedData[sortedData.length - 1]

  // Median
  const mid = Math.floor(sortedData.length / 2)
  const median = sortedData.length % 2 !== 0
    ? sortedData[mid]
    : (sortedData[mid - 1] + sortedData[mid]) / 2

  // Mode
  const frequency: Record<number, number> = {}
  let maxFreq = 0
  let mode: number | null = null

  data.forEach(value => {
    frequency[value] = (frequency[value] || 0) + 1
    if (frequency[value] > maxFreq) {
      maxFreq = frequency[value]
      mode = value
    }
  })

  if (maxFreq === 1) mode = null

  // Standard deviation
  const variance = data.reduce((acc, val) => acc + Math.pow(val - average, 2), 0) / data.length
  const standardDeviation = Math.sqrt(variance)

  return {
    count: data.length,
    sum,
    average,
    min,
    max,
    median,
    mode,
    standardDeviation
  }
}

/**
 * Composable for data display operations
 */
export function useDataDisplay<T>(data: Ref<T[]>) {
  const sortOptions = ref<SortOptions>({
    direction: 'asc'
  })
  const filterOptions = ref<FilterOptions>({})
  const paginationOptions = ref<PaginationOptions>({
    page: 1,
    perPage: 10
  })
  const searchQuery = ref('')

  // Computed properties
  const filteredData = computed(() => {
    let result = data.value

    // Apply search
    if (searchQuery.value.trim()) {
      result = searchData(result, searchQuery.value)
    }

    // Apply filters
    if (filterOptions.value.value !== undefined) {
      result = filterData(result, filterOptions.value)
    }

    // Apply sorting
    if (sortOptions.value.key || sortOptions.value.sortFn) {
      result = sortData(result, sortOptions.value)
    }

    return result
  })

  const paginatedData = computed(() => {
    return paginateData(filteredData.value, {
      ...paginationOptions.value,
      total: filteredData.value.length
    })
  })

  // Methods
  const sort = (options: SortOptions) => {
    sortOptions.value = { ...sortOptions.value, ...options }
  }

  const filter = (options: FilterOptions) => {
    filterOptions.value = { ...filterOptions.value, ...options }
  }

  const paginate = (options: PaginationOptions) => {
    paginationOptions.value = { ...paginationOptions.value, ...options }
  }

  const search = (query: string) => {
    searchQuery.value = query
  }

  const resetFilters = () => {
    filterOptions.value = {}
    searchQuery.value = ''
  }

  const resetSort = () => {
    sortOptions.value = { direction: 'asc' }
  }

  const resetPagination = () => {
    paginationOptions.value = { page: 1, perPage: 10 }
  }

  const resetAll = () => {
    resetFilters()
    resetSort()
    resetPagination()
  }

  return {
    // State
    sortOptions,
    filterOptions,
    paginationOptions,
    searchQuery,

    // Computed
    filteredData,
    paginatedData,

    // Methods
    sort,
    filter,
    paginate,
    search,
    resetFilters,
    resetSort,
    resetPagination,
    resetAll,

    // Export individual utilities
    formatNumber,
    formatDate,
    formatRelativeTime,
    formatFileSize,
    formatPercentage,
    sortData,
    filterData,
    paginateData,
    searchData,
    groupData,
    calculateStats
  }
}

// Export types
export type {
  FormatOptions,
  DateFormatOptions,
  SortOptions,
  FilterOptions,
  PaginationOptions
}
