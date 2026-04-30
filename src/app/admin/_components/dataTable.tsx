"use client";

import {
  EmptyState,
  Key,
  Label,
  ListBox,
  Pagination,
  Select,
  Table,
} from "@heroui/react";
import { useState } from "react";
import { FiInbox } from "react-icons/fi";
import Search from "./search";

interface PropTypes {
  columns: any[];
  rows: any[];
  renderCell: (row: any, columnKey: React.Key) => React.ReactNode;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  onPageChange?: (page: number) => void;
  onSearch?: (value: string) => void;
  search?: string;
  onLimitChange?: (limit: number) => void;
  placeholder?: string;
}
export default function DataTable({
  columns,
  rows,
  renderCell,
  pagination,
  onPageChange,
  onSearch,
  search,
  onLimitChange,
  placeholder,
}: PropTypes) {
  const [selectedLimit, setSelectedLimit] = useState<Key | null>(
    pagination?.limit ?? 10,
  );
  const start =
    pagination?.total > 0 ? (pagination.page - 1) * pagination.limit + 1 : 0;
  const end = Math.min(pagination?.page * pagination?.limit, pagination?.total);
  return (
    <div>
      <div className="flex justify-end mb-4">
        {onSearch && (
          <Search
            onSearch={onSearch}
            placeholder={placeholder}
            defaultValue={search}
          />
        )}
      </div>
      <Table aria-label="Table with dynamic content" className="min-h-[200px]">
        <Table.ScrollContainer>
          <Table.Content>
            <Table.Header>
              {columns.map((column) => (
                <Table.Column
                  key={column.id}
                  isRowHeader={column.id === "name" || column.id === "title"}
                  aria-label={column.label}
                  id={column.id}
                >
                  {column.label}
                </Table.Column>
              ))}
            </Table.Header>

            <Table.Body
              items={rows}
              renderEmptyState={() => (
                <EmptyState className="flex h-96 w-full flex-col items-center justify-center gap-4 text-center">
                  <FiInbox size={24} />
                  <span className="lg:text-lg text-muted text-sm">
                    No results found
                  </span>
                </EmptyState>
              )}
            >
              <Table.Collection items={rows}>
                {(row) => (
                  <Table.Row key={row.id}>
                    {columns.map((column) => (
                      <Table.Cell key={column.id}>
                        {renderCell(row, column.id)}
                      </Table.Cell>
                    ))}
                  </Table.Row>
                )}
              </Table.Collection>
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>

        <Table.Footer>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 w-full">
            <div className="flex flex-col md:flex-row items-center gap-2">
              <Label>Rows per page</Label>
              <Select
                className="w-30"
                value={selectedLimit}
                onChange={(key) => {
                  setSelectedLimit(key);
                  onLimitChange?.(Number(key));
                }}
              >
                <Select.Trigger>
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>

                <Select.Popover>
                  <ListBox>
                    <ListBox.Item id={10} textValue="10">
                      10
                      <ListBox.ItemIndicator />
                    </ListBox.Item>
                    <ListBox.Item id={20} textValue="20">
                      20
                      <ListBox.ItemIndicator />
                    </ListBox.Item>
                    <ListBox.Item id={50} textValue="50">
                      50
                      <ListBox.ItemIndicator />
                    </ListBox.Item>
                  </ListBox>
                </Select.Popover>
              </Select>
            </div>
            <div>
              <Pagination
                size="md"
                className="flex flex-col md:flex-row items-center gap-2"
              >
                <Pagination.Summary className="text-sm">
                  {start} - {end} of {pagination.total} results
                </Pagination.Summary>
                <Pagination.Content>
                  <Pagination.Item>
                    <Pagination.Previous
                      isDisabled={pagination.page === 1}
                      onPress={() => onPageChange?.(pagination.page - 1)}
                    >
                      <Pagination.PreviousIcon />
                      <span>Previous</span>
                    </Pagination.Previous>
                  </Pagination.Item>
                  <Pagination.Item>
                    {Array.from(
                      { length: pagination.totalPages },
                      (_, i) => i + 1,
                    ).map((page) => (
                      <Pagination.Link
                        key={page}
                        isActive={page === pagination.page}
                        onPress={() => onPageChange?.(page)}
                      >
                        {page}
                      </Pagination.Link>
                    ))}
                  </Pagination.Item>
                  <Pagination.Item>
                    <Pagination.Next
                      isDisabled={pagination.page === pagination.totalPages}
                      onPress={() => onPageChange?.(pagination.page + 1)}
                    >
                      <span>Next</span>
                      <Pagination.NextIcon />
                    </Pagination.Next>
                  </Pagination.Item>
                </Pagination.Content>
              </Pagination>
            </div>
          </div>
        </Table.Footer>
      </Table>
    </div>
  );
}
