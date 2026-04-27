import { useState, useCallback, useMemo } from 'react';

export const usePagination = (items = [], itemsPerPage = 10) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [sortBy, setSortBy] = useState(null);
    const [sortOrder, setSortOrder] = useState('asc');
    const [filters, setFilters] = useState({});

    const totalPages = useMemo(() =>
        Math.ceil(items.length / itemsPerPage),
        [items.length, itemsPerPage]
    );

    const paginatedItems = useMemo(() => {
        let filtered = [...items];

        // Apply filters
        Object.entries(filters).forEach(([key, value]) => {
            if (value) {
                filtered = filtered.filter(item =>
                    String(item[key]).toLowerCase().includes(String(value).toLowerCase())
                );
            }
        });

        // Apply sorting
        if (sortBy) {
            filtered.sort((a, b) => {
                const aVal = a[sortBy];
                const bVal = b[sortBy];

                if (typeof aVal === 'string') {
                    return sortOrder === 'asc'
                        ? aVal.localeCompare(bVal)
                        : bVal.localeCompare(aVal);
                }

                return sortOrder === 'asc'
                    ? aVal - bVal
                    : bVal - aVal;
            });
        }

        // Apply pagination
        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;

        return filtered.slice(start, end);
    }, [items, currentPage, itemsPerPage, sortBy, sortOrder, filters]);

    const goToPage = useCallback((page) => {
        setCurrentPage(Math.max(1, Math.min(page, totalPages)));
    }, [totalPages]);

    const nextPage = useCallback(() => {
        setCurrentPage(prev => Math.min(prev + 1, totalPages));
    }, [totalPages]);

    const prevPage = useCallback(() => {
        setCurrentPage(prev => Math.max(prev - 1, 1));
    }, []);

    const setFilter = useCallback((key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
        setCurrentPage(1);
    }, []);

    const clearFilters = useCallback(() => {
        setFilters({});
        setCurrentPage(1);
    }, []);

    const setSort = useCallback((key) => {
        if (sortBy === key) {
            setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(key);
            setSortOrder('asc');
        }
    }, [sortBy]);

    return {
        currentPage,
        totalPages,
        items: paginatedItems,
        goToPage,
        nextPage,
        prevPage,
        setFilter,
        clearFilters,
        filters,
        setSort,
        sortBy,
        sortOrder
    };
};

export default usePagination;
