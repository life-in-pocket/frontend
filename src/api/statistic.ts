import request from "./client";
import type { StatisticBlock, CircleBlock } from "../types/statistic";

const PATH = "/statistic";
export const getStatistic = (firstDate: string, lastDate: string): Promise<StatisticBlock[]> =>
    request<StatisticBlock[]>(`${PATH}/histogram?first_date=${firstDate}&last_date=${lastDate}`);

export const getCircleChart = (firstDate: string, lastDate: string): Promise<CircleBlock[]> =>
    request<CircleBlock[]>(`${PATH}/circle-statistic?first_date=${firstDate}&last_date=${lastDate}`)