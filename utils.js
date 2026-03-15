import { HttpsProxyAgent } from "https-proxy-agent";
import fetch from "node-fetch";
import chalk from "chalk";
import * as cheerio from "cheerio";
import axios from "axios";

export async function generateRecapctha(url) {
  const payload = {
    clientKey:
      "CAP-A6CC9096374D33B8E4F031598C4C35653DA8C5297547E18FC336DE063D1A6AC5",
    task: {
      type: "ReCaptchaV2TaskProxyLess",
      websiteKey: "6LcJSWUUAAAAAC8T2AZnZHYO9cD2gs6gjVKv4QTm",
      websiteURL: url,
    },
  };

  try {
    const res = await axios.post(
      "https://api.capsolver.com/createTask",
      payload,
    );
    const task_id = res.data.taskId;
    if (!task_id) {
      console.log("Failed to create task:", res.data);
      return;
    }
    console.log("Got taskId:", task_id);

    while (true) {
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Delay for 1 second

      const getResultPayload = {
        clientKey:
          "CAP-A6CC9096374D33B8E4F031598C4C35653DA8C5297547E18FC336DE063D1A6AC5",
        taskId: task_id,
      };
      const resp = await axios.post(
        "https://api.capsolver.com/getTaskResult",
        getResultPayload,
      );
      const status = resp.data.status;

      if (status === "ready") {
        return resp.data.solution.gRecaptchaResponse;
      }
      if (status === "failed" || resp.data.errorId) {
        console.log("Solve failed! response:", resp.data);
        return;
      }
    }
  } catch (error) {
    console.error("Error:", error);
  }
}

function cookieHelper(arrayCookie) {
  let newCookie = "";
  for (let index = 0; index < arrayCookie.length; index++) {
    const element = arrayCookie[index];
    if (index < arrayCookie.length - 1) {
      newCookie += element.split(";")[0] + "; ";
    } else {
      newCookie += element.split(";")[0];
    }
  }
  return newCookie;
}

export function log(msg, type = "info") {
  const timestamp = new Date().toLocaleTimeString();
  switch (type) {
    case "success":
      console.log(`[${timestamp}] ➤  ${chalk.green(msg)}`);
      break;
    case "custom":
      console.log(`[${timestamp}] ➤  ${chalk.magenta(msg)}`);
      break;
    case "error":
      console.log(`[${timestamp}] ➤  ${chalk.red(msg)}`);
      break;
    case "warning":
      console.log(`[${timestamp}] ➤  ${chalk.yellow(msg)}`);
      break;
    default:
      console.log(`[${timestamp}] ➤  ${msg}`);
  }
}

export function randStr(length) {
  let text = "";
  const possible = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

  for (let i = 0; i < length; i++)
    text += possible.charAt(Math.floor(Math.random() * possible.length));

  return text;
}

export async function makeRequest(
  url,
  body = null,
  headers = {},
  proxy = null,
  retries = 5,
) {
  let attempt = 0;

  // Fungsi untuk melakukan request
  const makeRequestWithRetry = async () => {
    attempt++;
    const options = {
      method: body ? "POST" : "GET",
      headers: {
        ...headers,
      },
    };

    // Jika proxy disediakan, atur agent
    if (proxy) {
      options.agent = new HttpsProxyAgent(proxy);
    }

    if (body) {
      options.body = body;
    }

    try {
      const response = await fetch(url, options);
      const data = await response.text();
      const cookies = await response.headers.raw()["set-cookie"];
      const cookie = cookies ? cookieHelper(cookies) : null;
      const status = await response.status;
      return { data, cookie, status };
    } catch (error) {
      // Menangani kesalahan
      if (attempt < retries) {
        log(
          `Attempt ${attempt} failed ${error.toString()}. Retrying...`,
          "error",
        );
        return makeRequestWithRetry(); // Retry request
      } else {
        // Jika semua percobaan gagal, lemparkan error
        if (error.code === "ECONNREFUSED") {
          throw new Error("Proxy connection refused after retries.");
        } else if (error.code === "ETIMEDOUT") {
          throw new Error("Proxy connection timed out after retries.");
        } else if (error.message.includes("fetch")) {
          throw new Error("Network error or invalid URL after retries.");
        } else {
          throw error; // Lemparkan error lainnya setelah retry
        }
      }
    }
  };

  return makeRequestWithRetry();
}

export function generateRandomDotTrickEmail(email) {
  if (!email.includes("@gmail.com")) {
    throw new Error("Hanya mendukung email Gmail.");
  }

  const [localPart, domain] = email.split("@");
  const results = [];

  function generate(current, remaining) {
    if (!remaining) {
      // Abaikan kombinasi yang dimulai dengan titik
      if (!current.startsWith(".")) {
        results.push(current);
      }
      return;
    }

    // Tambahkan karakter berikutnya tanpa titik
    generate(current + remaining[0], remaining.slice(1));

    // Tambahkan titik (jika tidak berada di akhir local part)
    if (remaining.length > 1) {
      generate(current + "." + remaining[0], remaining.slice(1));
    }
  }

  // Mulai proses rekursif
  generate("", localPart);

  // Pilih satu kombinasi secara acak
  const randomIndex = Math.floor(Math.random() * results.length);
  return `${results[randomIndex]}@${domain}`;
}

export function extractUrlsFromHtml(html) {
  const $ = cheerio.load(html); // Parse HTML menggunakan cheerio
  const urls = [];

  // Ambil semua elemen <a> dengan atribut href
  $("a[href]").each((index, element) => {
    const url = $(element).attr("href");
    urls.push(url);
  });

  return urls;
}

export function extractHiddenInputs(html) {
  const $ = cheerio.load(html); // Parse HTML menggunakan cheerio
  const hiddenInputs = {};

  // Cari semua elemen <input> dengan atribut type="hidden"
  $('input[type="hidden"]').each((index, element) => {
    const name = $(element).attr("name"); // Ambil atribut 'name'
    const value = $(element).attr("value"); // Ambil atribut 'value'
    if (name) {
      hiddenInputs[name] = value || ""; // Simpan nilai dalam objek
    }
  });

  return hiddenInputs;
}
