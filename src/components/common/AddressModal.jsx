import { Modal, Form, Input, message } from "antd";
import { addAddress, updateAddress } from "../../api/address.api";
import { useAuth } from "../../context/AuthContext";

const AddressModal = ({ open, onClose, editingAddress, onSuccess, handleSelectAddress }) => {
  const [form] = Form.useForm();
  const { token } = useAuth();

  const isEdit = !!editingAddress;

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      if (isEdit) {
        await updateAddress(editingAddress.id, values, token);
        handleSelectAddress(values)
        message.success("Address updated");
      } else {
        await addAddress(values, token);

        message.success("Address added");
      }

      onSuccess();
      onClose();
      form.resetFields();
    } catch (err) {
      message.error(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <Modal
      title={isEdit ? "Edit Address" : "Add New Address"}
      open={open}
      onOk={handleSubmit}
      onCancel={onClose}
      okText="Save Address"
      destroyOnClose
    >
      <Form layout="vertical" form={form} initialValues={editingAddress || {}}>
        <Form.Item
          name="address_line1"
          label="Address Line 1"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>

        <Form.Item name="address_line2" label="Address Line 2">
          <Input />
        </Form.Item>

        <Form.Item name="city" label="City" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="state" label="State" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="pincode" label="Pincode" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default AddressModal;
