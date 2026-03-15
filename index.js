import fs from "fs";
import delay from "delay";
import { convert } from "html-to-text";
import imaps from "imap-simple";
import { faker } from "@faker-js/faker";
import {
  generateRandomDotTrickEmail,
  extractHiddenInputs,
  extractUrlsFromHtml,
  generateRecapctha,
  log,
  makeRequest,
} from "./utils.js";

(async () => {
  let i = 0;
  const datafile = fs.readFileSync("list.txt", "utf8").split("\n");
  for (let index = 0; index < datafile.length; index++) {
    try {
      //const proxy = "http://beezlhlk-rotate:v4ejwei251ki@p.webshare.io:80/";
      const password = "12345yy";
      const randomVariant = "adhamkukuh@gmail.com";
      const email = generateRandomDotTrickEmail(randomVariant);
      log(`Get email register with ${email}`, "warning");
      const getRegister = await makeRequest(
        `https://dmo.gameking.com/Sign/AjaxSignUpEmailSend.aspx?email=${email}`,
        null,
        {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/115.0",
          Accept: "*/*",
          "Accept-Language": "en-US,en;q=0.5",
          "Content-Type": "application/x-www-form-urlencoded",
          "X-Requested-With": "XMLHttpRequest",
          Referer: "https://dmo.gameking.com/Sign/SignUp.aspx",
          "Sec-Fetch-Dest": "empty",
          "Sec-Fetch-Mode": "cors",
          "Sec-Fetch-Site": "same-origin",
        },
        null,
      );
      if (getRegister.data.includes("new")) {
        log(`email valid detect ${email}`, "warning");
        log("link berhasil dikirim ke email....", "warning");
        await delay(3000);

        let connection = await imaps.connect({
          imap: {
            password: "xugf tzwn aknh ixyl",
            user: "adhamkukuh@gmail.com",
            host: "imap.gmail.com",
            port: 993,
            authTimeout: 0,
            tls: true,
            tlsOptions: { rejectUnauthorized: false },
          },
        });
        // console.log(connection)
        console.log("CONNECTION SUCCESSFUL", new Date().toString());
        const box = await connection.openBox("INBOX");

        const searchCriteria = ["ALL", ["TO", email]];

        const fetchOptions = {
          bodies: ["HEADER", "TEXT"],
          markSeen: false,
        };
        let parsing;

        do {
          try {
            const results = await connection.search(
              searchCriteria,
              fetchOptions,
            );
            let emailText = convert(
              results[results.length - 1]["parts"][0]["body"],
            );
            const extractedUrl = extractUrlsFromHtml(
              Buffer.from(emailText, "base64").toString("utf-8"),
            );
            parsing = extractedUrl[1];
            // console.log('PARSING => '+parsing);
          } catch (error) {
            log("waiting link register in email...", "error");
            try {
              let emailText = convert(results[0]["parts"][0]["body"]);
              // console.log(emailText);
              const extractedUrl = extractUrlsFromHtml(
                Buffer.from(emailText, "base64").toString("utf-8"),
              );
              parsing = extractedUrl[1];
            } catch (error) {
              log("waiting link register in email...", "error");
              try {
                let emailText = convert(results[0]["parts"][0]["body"]);
                // console.log(emailText);
                const extractedUrl = extractUrlsFromHtml(
                  Buffer.from(emailText, "base64").toString("utf-8"),
                );
                parsing = extractedUrl[1];
              } catch (error) {
                log("waiting link register in email...", "error");
              }
            }
          }
        } while (!parsing);

        connection.end();
        log(`link found ${parsing} `, "warning");
        const create = await makeRequest(
          parsing,
          null,
          {
            Accept:
              "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
            "Accept-Language": "en-US,en;q=0.9",
            "Cache-Control": "max-age=0",
            Connection: "keep-alive",
            "Content-Type": "application/x-www-form-urlencoded",
            Origin: "https://dmo.gameking.com",
            "Sec-Fetch-Dest": "document",
            "Sec-Fetch-Mode": "navigate",
            "Sec-Fetch-Site": "same-origin",
            "Sec-Fetch-User": "?1",
            "Upgrade-Insecure-Requests": "1",
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
            "sec-ch-ua":
              '"Google Chrome";v="131", "Chromium";v="131", "Not_A Brand";v="24"',
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": '"Windows"',
          },
          null,
        );
        if (create.data.includes("You have successfully")) {
          log("page found", "success");
          log("waiting capctha solver..", "warning");

          let getId;
          let userId;
          let peler;

          do {
            peler = fs.readFileSync("list.txt", "utf8").split("\n");
            userId = peler[i];
            if (!userId) {
              break;
            }
            getId = await makeRequest(
              "https://dmo.gameking.com/Common/AjaxIDUsingCount.aspx",
              `userid=${userId
                .replaceAll(/[^a-zA-Z0-9]/g, "")
                .toLocaleLowerCase()}`,
              {
                Accept:
                  "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
                "Accept-Language": "en-US,en;q=0.9",
                "Cache-Control": "max-age=0",
                Connection: "keep-alive",
                "Content-Type": "application/x-www-form-urlencoded",
                Origin: "https://dmo.gameking.com",
                "Sec-Fetch-Dest": "document",
                "Sec-Fetch-Mode": "navigate",
                "Sec-Fetch-Site": "same-origin",
                "Sec-Fetch-User": "?1",
                "Upgrade-Insecure-Requests": "1",
                "User-Agent":
                  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
                "sec-ch-ua":
                  '"Google Chrome";v="131", "Chromium";v="131", "Not_A Brand";v="24"',
                "sec-ch-ua-mobile": "?0",
                "sec-ch-ua-platform": '"Windows"',
              },
              null,
            );
            i++;
            if (i > userId.length) {
              break;
            }
          } while (!getId.data.includes("0"));
          if (!userId) {
            log("user Id tidak ada yg valid", "error");
            break;
          }
          log(`found name ${userId}`, "success");

          let getNick;
          let usernick;
          do {
            usernick = faker.internet.displayName();
            getNick = await makeRequest(
              "https://dmo.gameking.com/Common/AjaxNickUsingCount.aspx",
              `usernick=${usernick
                .replaceAll(/[^a-zA-Z0-9]/g, "")
                .toLocaleLowerCase()}`,
              {
                Accept:
                  "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
                "Accept-Language": "en-US,en;q=0.9",
                "Cache-Control": "max-age=0",
                Connection: "keep-alive",
                "Content-Type": "application/x-www-form-urlencoded",
                Cookie:
                  "_ga=GA1.1.773711717.1733278380; _ga_SQ8W89WF8F=GS1.1.1733278380.1.1.1733278639.0.0.0; _gcl_au=1.1.2096923284.1733278380.647880946.1733278662.1733278684; _ga_YFSH910606=GS1.1.1733278380.1.1.1733278684.0.0.0",
                Origin: "https://dmo.gameking.com",
                "Sec-Fetch-Dest": "document",
                "Sec-Fetch-Mode": "navigate",
                "Sec-Fetch-Site": "same-origin",
                "Sec-Fetch-User": "?1",
                "Upgrade-Insecure-Requests": "1",
                "User-Agent":
                  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
                "sec-ch-ua":
                  '"Google Chrome";v="131", "Chromium";v="131", "Not_A Brand";v="24"',
                "sec-ch-ua-mobile": "?0",
                "sec-ch-ua-platform": '"Windows"',
              },
              null,
            );
          } while (!getNick.data.includes("0"));
          log(`found name ${usernick}`, "success");

          let CreateFinal;
          let emailvalidation;
          let user;

          do {
            const hiddenInputs = extractHiddenInputs(create.data);
            console.log("hiddeninputs=====>", hiddenInputs);
            console.log("url====>", parsing);
            const capcthakey = await generateRecapctha(parsing);
            console.log(capcthakey);
            log(capcthakey.substring(0, 20) + "....", "success");
            const data = {
              jid: hiddenInputs.jid,
              email: email,
              vf: hiddenInputs.vf,
              userid: userId
                .replaceAll(/[^a-zA-Z0-9]/g, "")
                .toLocaleLowerCase(),
              usernick: usernick
                .replaceAll(/[^a-zA-Z0-9]/g, "")
                .toLocaleLowerCase(),
              userpw: password,
              userpwchk: password,
              birthMM: "11",
              birthDD: "11",
              birthYYYY: "1999",
              user_recommend: "",
              "g-recaptcha-response": capcthakey,
            };

            // Konversi data ke URL-encoded
            const formBody = new URLSearchParams(data);

            CreateFinal = await makeRequest(
              "https://www.gameking.com/Sign/AjaxSignUpWriteProc.aspx",
              formBody,
              {
                Accept:
                  "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
                "Accept-Language": "en-US,en;q=0.9",
                "Cache-Control": "max-age=0",
                Connection: "keep-alive",
                "Content-Type": "application/x-www-form-urlencoded",
                Cookie:
                  "_ga=GA1.1.773711717.1733278380; _ga_SQ8W89WF8F=GS1.1.1733278380.1.1.1733278639.0.0.0; _gcl_au=1.1.2096923284.1733278380.647880946.1733278662.1733278684; _ga_YFSH910606=GS1.1.1733278380.1.1.1733278684.0.0.0",
                Origin: "https://dmo.gameking.com",
                Referer: parsing,
                "Sec-Fetch-Dest": "document",
                "Sec-Fetch-Mode": "navigate",
                "Sec-Fetch-Site": "same-origin",
                "Sec-Fetch-User": "?1",
                "Upgrade-Insecure-Requests": "1",
                "User-Agent":
                  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
                "sec-ch-ua":
                  '"Google Chrome";v="131", "Chromium";v="131", "Not_A Brand";v="24"',
                "sec-ch-ua-mobile": "?0",
                "sec-ch-ua-platform": '"Windows"',
              },
              null,
            );

            await delay(1000);
            console.log(CreateFinal);
          } while (CreateFinal.status > 300);
          if (CreateFinal.data.includes("success")) {
            fs.appendFileSync(
              "account.txt",
              `--------------DATA-------------\nEMAIL : ${email}\nPASSWORD : ${password}\nUSER ID : ${userId
                .replaceAll(".", "")
                .toLocaleLowerCase()}\n------------------------------\nUSER NICK : ${usernick
                .replaceAll(".", "")
                .toLocaleLowerCase()}\n------------------------------\n\n`,
            );
            log("register berhasil...", "success");
          } else {
            log("register failed", "error");
          }
        } else {
          log("page not load full", "error");
        }
      } else {
        console.log(getRegister.data);
        log("email not valid ...", "error");
      }
    } catch (error) {
      log(error.toString(), "error");
    }
    console.log("");
  }
})();
