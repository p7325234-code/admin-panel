import { Create, useForm } from "@refinedev/antd";
import { Form, Input, Select } from "antd";
import type { User } from "../../types";

export const UserCreate: React.FC = () => {
  const { formProps, saveButtonProps } = useForm<User>();

  return (
    <Create saveButtonProps={saveButtonProps}>
      <Form {...formProps} layout="vertical">
        <Form.Item
          label="Name"
          name="name"
          rules={[
            {
              required: true,
              message: "Please enter a name",
            },
          ]}>
          <Input />
        </Form.Item>

        <Form.Item
          label="Email"
          name="email"
          rules={[
            {
              required: true,
              message: "Please enter an email",
            },
            {
              type: "email",
              message: "Please enter a valid email",
            },
          ]}>
          <Input />
        </Form.Item>

        <Form.Item
          label="Role"
          name="role"
          rules={[
            {
              required: true,
              message: "Please select a role",
            },
          ]}>
          <Select>
            <Select.Option value="admin">Admin</Select.Option>
            <Select.Option value="user">User</Select.Option>
            <Select.Option value="manager">Manager</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Create>
  );
};
