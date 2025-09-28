import React from "react";
import { Form, Input, Button, Card, Checkbox } from "antd";
import { Link, useNavigate } from "react-router-dom";


const SignUp = () => {
  const navigate = useNavigate()
  const onFinish = (values) => {
    console.log("Ro‘yxatdan o‘tish ma'lumotlari:", values);
    navigate("/home")

  };
  
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <Card
        title={<h2 className="text-center">Akkoutga Kirish</h2>}
        className="w-full max-w-md shadow-lg rounded-2xl"
      >
        <Form
          name="register"
          layout="vertical"
          onFinish={onFinish}
        >
          <Form.Item
            label="Ism Familiyangiz"
            name="username"
            rules={[{ required: true, message: "Iltimos ismingizni kiriting!" }]}
          >
            <Input placeholder="Ismingizni kiriting" />
          </Form.Item>
          <Form.Item
            label="Parol"
            name="password"
            rules={[{ required: true, message: "Iltimos parol kiriting!" }]}
          >
            <Input.Password placeholder="Parolni kiriting" />
          </Form.Item>


          
          <Form.Item>
            <div className="flex items-center justify-between">
              <Checkbox>Parolni eslab qolish </Checkbox>
              <Link to="/register" className="text-blue-600 hover:underline">
                Ro'yxatdan o'tish
              </Link>
            </div>
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="w-full bg-blue-900 rounded-xl"
            >
              Kirish
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default SignUp;
