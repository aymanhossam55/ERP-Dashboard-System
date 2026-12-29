import { Button, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import { FrownOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

const NotFound404 = () => {
    const navigate = useNavigate();

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-6 text-center">
            <div className="flex max-w-xl flex-col items-center justify-center">
                <FrownOutlined style={{ fontSize: "100px", color: "#13476D" }} />
                <Title
                    level={1}
                    style={{ color: "#13476D", marginTop: "1rem" }}
                >
                    404 - Page Not Found
                </Title>
                <Text
                    type="secondary"
                    className="text-lg"
                >
                    Oops! The page you're looking for doesn't exist or has been moved.
                </Text>

                <Button
                    type="primary"
                    size="large"
                    className="mt-6"
                    style={{
                        backgroundColor: "#13476D",
                        borderColor: "#13476D",
                    }}
                    onClick={() => navigate("/profile")}
                >
                    Go to Profile
                </Button>
            </div>
        </div>
    );
};

export default NotFound404;
