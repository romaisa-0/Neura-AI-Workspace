import axios from "axios";

export async function sendChatMessage(message) {
  try {
    const response = await axios.post(
      "http://127.0.0.1:8001/api/v1/chat",
      {
        message,
        user_id: "default-user",
        memory_limit: 5,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 60000,
      },
    );

    return response.data;
  } catch (error) {
    const detail = error.response?.data?.detail;

    if (Array.isArray(detail)) {
      throw new Error(
        detail.map((item) => item.msg).join(", "),
      );
    }

    throw new Error(
      detail ||
        error.response?.data?.message ||
        error.message ||
        "Unable to connect to Neura backend.",
    );
  }
}