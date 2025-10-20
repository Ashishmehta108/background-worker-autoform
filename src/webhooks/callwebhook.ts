import axios from "axios";
import { webhookUrl } from "../utils/env";

export const callWebhook = async (data: string, personaId: string) => {
  try {
    const response = await axios.put(webhookUrl! + `${personaId}`, { data });
    if (response.status === 200) {
      return "success";
    } else {
      return "failed";
    }
  } catch (error) {
    return error;
  }
};
