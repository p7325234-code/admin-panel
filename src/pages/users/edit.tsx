import React from "react";
import { useForm, Edit } from "@refinedev/antd";
import { Form, Input, Select } from "antd";
import type { User } from "../../types";
import { HttpError } from "@refinedev/core";

export const UserEdit: React.FC = () => {
  const { formProps, saveButtonProps } = useForm<User, HttpError>({
    resource: "users",
  });

  return (
    <Edit saveButtonProps={saveButtonProps}>
      <Form {...formProps} layout="vertical">
        <Form.Item label="Name" name="name" rules={[{ required: true, message: "Name is required" }]}>
          <Input />
        </Form.Item>
        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: "Email is required" },
            { type: "email", message: "Please enter a valid email" },
          ]}>
          <Input />
        </Form.Item>
        <Form.Item label="Role" name="role" rules={[{ required: true, message: "Role is required" }]}>
          <Select
            options={[
              { label: "Admin", value: "admin" },
              { label: "User", value: "user" },
              { label: "Manager", value: "manager" },
            ]}
          />
        </Form.Item>
      </Form>
    </Edit>
  );
};
