import React from "react";
import { Form, Input, Button, Card, Checkbox } from "antd";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
    const navigate = useNavigate()

    const onFinish = () => {
        localStorage.getItem({token:"token"})
        
        navigate("/home")

    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <Card
                title={<h2 className="text-center">Ro'yxatdan o'tish</h2>}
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
                        label="Email"
                        name="email"
                        rules={[
                            { required: true, message: "Iltimos email kiriting!" },
                            { type: "email", message: "Email noto‘g‘ri formatda!" },
                        ]}
                    >
                        <Input placeholder="Email kiriting" />
                    </Form.Item>

                    <Form.Item
                        label="Parol"
                        name="password"
                        rules={[{ required: true, message: "Iltimos parolni kiriting!" }]}
                    >
                        <Input.Password placeholder="Parolni kiriting" />
                    </Form.Item>






                    <Form.Item>
                        <Button
                            type="primary"
                            htmlType="submit"
                            className="w-full bg-blue-900 rounded-xl"
                        >
                            Sign Up
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
};

export default SignUp;
