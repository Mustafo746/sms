import { Injectable } from "@nestjs/common";
import axios from "axios";
import FormData from "form-data";

@Injectable()
export class SmsService {
  async sendOtp(phone_number: string) {
    let data = new FormData();
    data.append("mobile_phone", phone_number);
    data.append("message", "Bu Eskiz dan test");
    data.append("from", "4546");
    var config = {
      method: "post",
      maxBodyLength: Infinity,
      url: "https://notify.eskiz.uz/api/message/sms/send",
      headers: {
        authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3NzAxNzQxOTgsImlhdCI6MTc2NzU4MjE5OCwicm9sZSI6InRlc3QiLCJzaWduIjoiZTc1MGU3NThkOTE2Y2JiYmIzM2I5ODdkODM4ZDk5OWMwYWM5YWEyMTM3ZjFmYTdiNDBiNzg1MzI0MDczNGQwMCIsInN1YiI6IjEzODg1In0.Mn8Cxg2igA08o-fkIyF4BRVG1F4esKwZG5Xc0qXMkdM"
      },
      data: data,
    };

    axios(config)
      .then(function (response) {
        console.log(JSON.stringify(response.data));
      })
      .catch(function (error) {
        console.log(error);
      });
  }
}
