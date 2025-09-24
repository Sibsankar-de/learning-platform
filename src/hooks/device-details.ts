import { addData, getAllData } from "@/helpers/indexedDB";
import axios from "axios";
import { useEffect, useState } from "react"
import { UAParser } from "ua-parser-js";

const INDEX_STORE_NAME = 'devices';

export const useDeviceDetails = () => {
    const [deviceDetails, setDeviceDetails] = useState<Record<string, string> | null>(null);
    const [deviceId, setDeviceId] = useState<string>("");
    const [countryDetails, setCountryDetails] = useState<Record<string, string> | null>(null)

    // setup the device id
    useEffect(() => {
        // generate a unique device id
        const generateDeviceId = () => {
            return 'xxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
                const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
                return v.toString(16);
            });
        };

        // setup id in indexedDB
        const setupDeviceId = async () => {
            const idStore = await getAllData(INDEX_STORE_NAME) as Record<string, any>[];
            const existedId = idStore && idStore?.length > 0 ? (idStore[0] as any).deviceId : null;
            if (existedId) {
                setDeviceId(existedId);
                return;
            }
            const newId = generateDeviceId();
            await addData({ deviceId: newId }, INDEX_STORE_NAME);
            setDeviceId(newId);
        };

        if (!deviceId || deviceId.length < 0) setupDeviceId();
    }, [deviceId]);

    // get data from user agent
    useEffect(() => {
        const parser = new UAParser();
        const result = parser.getResult();
        // setDeviceDetails(result);
        const deviceObj: Record<string, any> = {
            deviceName: result.device.model || "",
            osName: result.os.name,
            osVersion: result.os.version,
            browserName: result.browser.name,
            browserVersion: result.browser.version,
            userAgent: result.ua
        }
        setDeviceDetails(deviceObj);
    }, []);

    // store the ip address and country details
    useEffect(() => {
        if (!deviceDetails?.ipAddress) {
            axios.get("https://ipapi.co/json/")
                .then(res => {
                    const data = res.data;
                    const ip = data?.ip || "";
                    const countryName = data.country_name || "";
                    const countryCode = data.country || "";
                    if (ip && deviceDetails) {
                        setDeviceDetails({ ...deviceDetails, ipAddress: ip })
                    }
                    setCountryDetails({
                        countryCode,
                        countryName
                    })
                });
        }
    }, [deviceDetails]);

    return { deviceDetails, deviceId, countryDetails };
}