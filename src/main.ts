import exMieczakiData from "../data/ex-mieczaki.json";
import historyData from "../data/history.json";
import latestData from "../data/latest.json";
import { renderCharts } from "./components/Charts";
import { renderExMieczaki } from "./components/ExMieczaki";
import { renderFooter } from "./components/Footer";
import { renderHeader } from "./components/Header";
import { renderPodium } from "./components/Podium";
import { renderTileGrid } from "./components/TileGrid";
import {
  getRankedContestants,
  mergeCurrentSnapshotsIntoHistory,
} from "./services/dataService";
import "./styles/main.css";
import type { HistorySnapshot, LatestSnapshot } from "./types/data";

function initApp(): void {
  const app = document.getElementById("app");
  if (!app) return;

  app.innerHTML = "";
  const latest = latestData as LatestSnapshot;
  const history = historyData as HistorySnapshot[];
  const rankedContestants = getRankedContestants(latest);
  const exSnapshot = exMieczakiData as LatestSnapshot;
  const exMieczaki = getRankedContestants(exSnapshot);
  const chartHistory = mergeCurrentSnapshotsIntoHistory(
    history,
    latest,
    exSnapshot,
  );

  renderHeader(app, rankedContestants, latest);
  renderPodium(app, rankedContestants);
  renderTileGrid(app, rankedContestants);
  renderExMieczaki(app, exMieczaki);
  renderCharts(app, chartHistory, latest);
  renderFooter(app);
}

document.addEventListener("DOMContentLoaded", initApp);

// Also run immediately if DOM is already loaded
if (
  document.readyState === "complete" ||
  document.readyState === "interactive"
) {
  initApp();
}
