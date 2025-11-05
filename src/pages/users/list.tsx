import React from "react";
import { List, useTable, EditButton } from "@refinedev/antd";
import { Table, Form, Input, Space } from "antd";
import type { User } from "../../types";
import { SearchOutlined } from "@ant-design/icons";
import { HttpError } from "@refinedev/core";

interface IUserSearch {
  q?: string;
}

export const UserList: React.FC = () => {
  const { tableProps, searchFormProps } = useTable<User, HttpError, IUserSearch>({
    resource: "users",
    onSearch: (values) => {
      return [
        {
          field: "q",
          operator: "contains",
          value: values.q,
        },
      ];
    },
  });

  return (
    <List>
      <Form {...searchFormProps} layout="inline" style={{ marginBottom: 16 }}>
        <Space>
          <Form.Item name="q">
            <Input placeholder="Search users" prefix={<SearchOutlined />} allowClear />
          </Form.Item>
        </Space>
      </Form>
      <Table {...tableProps} rowKey="id">
        <Table.Column dataIndex="id" title="ID" sorter />
        <Table.Column dataIndex="name" title="Name" sorter />
        <Table.Column dataIndex="email" title="Email" sorter />
        <Table.Column dataIndex="role" title="Role" sorter />
        <Table.Column<User>
          title="Actions"
          dataIndex="actions"
          render={(_, record) => (
            <Space>
              <EditButton hideText size="small" recordItemId={record.id} />
            </Space>
          )}
        />
      </Table>
    </List>
  );
};
