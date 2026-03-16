"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import Chart from "chart.js/auto";

export default function Home() {
  const lineRef = useRef<HTMLCanvasElement | null>(null);
  const gaugeRef = useRef<HTMLCanvasElement | null>(null);
  const gaugeValue = 0.5819;
  const gaugeNeedleAngle = -90 + gaugeValue * 180;

  useEffect(() => {
    const lucide = (window as unknown as { lucide?: { createIcons: () => void } })
      ?.lucide;
    lucide?.createIcons();

    if (!lineRef.current || !gaugeRef.current) return;

    const lineCtx = lineRef.current.getContext("2d");
    const gaugeCtx = gaugeRef.current.getContext("2d");
    if (!lineCtx || !gaugeCtx) return;

    const lineGradient = lineCtx.createLinearGradient(0, 0, 0, 220);
    lineGradient.addColorStop(0, "rgba(99, 82, 242, 0.3)");
    lineGradient.addColorStop(1, "rgba(99, 82, 242, 0)");

    const activeDayMarker = {
      id: "activeDayMarker",
      afterDraw(chart: Chart<"line">) {
        const xScale = chart.scales.x;
        const ctx = chart.ctx;
        const firstTickX = xScale.getPixelForTick(0);
        const y = chart.chartArea.bottom + 18;
        ctx.save();
        ctx.shadowColor = "rgba(91, 76, 255, 0.35)";
        ctx.shadowBlur = 12;
        ctx.fillStyle = "#5b4cff";
        ctx.beginPath();
        ctx.arc(firstTickX, y, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#ffffff";
        ctx.font = "600 11px Inter, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("21", firstTickX, y + 0.5);
        ctx.restore();
      },
    };

    const lineChart = new Chart(lineCtx, {
      type: "line",
      data: {
        labels: ["21", "22", "23", "24", "25", "26", "27"],
        datasets: [
          {
            data: [4, 11, 7, 5, 10, 7, 15],
            borderColor: "#5b4cff",
            backgroundColor: lineGradient,
            borderWidth: 3,
            pointRadius: 3,
            pointBackgroundColor: "#5b4cff",
            pointBorderWidth: 0,
            fill: true,
            tension: 0.45,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { enabled: false },
        },
        layout: {
          padding: { bottom: 32 },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              color: "#a6abc0",
              font: { size: 11 },
              callback: function (value, index) {
                return index === 0
                  ? ""
                  : (this as unknown as { getLabelForValue: (v: number) => string }).getLabelForValue(
                      value as number
                    );
              },
            },
            border: { display: false },
          },
          y: {
            grid: { color: "rgba(229, 232, 244, 0.9)" },
            ticks: { color: "#b5bad0", font: { size: 10 }, stepSize: 5 },
            border: { display: false },
          },
        },
      },
      plugins: [activeDayMarker],
    });

    const gaugeChart = new Chart(gaugeCtx, {
      type: "doughnut",
      data: {
        labels: ["Conversion", "Remaining"],
        datasets: [
          {
            data: [gaugeValue * 100, 100 - gaugeValue * 100],
            backgroundColor: [
              (() => {
                const gradient = gaugeCtx.createLinearGradient(0, 0, 0, 180);
                gradient.addColorStop(0, "#6a5bff");
                gradient.addColorStop(1, "#4b5bff");
                return gradient;
              })(),
              "#e6e8f4",
            ],
            borderWidth: 0,
            hoverOffset: 0,
            cutout: "75%",
          },
        ],
      },
      options: {
        rotation: -90,
        circumference: 180,
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { enabled: false },
        },
      },
    });

    return () => {
      lineChart.destroy();
      gaugeChart.destroy();
    };
  }, []);

  return (
    <div className="dashboard-shell">
      <Script
        src="https://unpkg.com/lucide@0.486.0/dist/umd/lucide.min.js"
        strategy="afterInteractive"
        onLoad={() => {
          const lucide = (
            window as unknown as { lucide?: { createIcons: () => void } }
          )?.lucide;
          lucide?.createIcons();
        }}
      />
      <div className="dashboard-card">
        <aside className="sidebar">
          <div className="logo-row">
            <div className="logo-badge">R</div>
            <span className="logo-text">flex</span>
          </div>

          <div className="menu-label">Menu</div>
          <nav className="menu">
            <button className="menu-item active">
              <span className="menu-icon">
                <i data-lucide="home" />
              </span>
              <span>Dashboard</span>
            </button>
            <button className="menu-item">
              <span className="menu-icon">
                <i data-lucide="shopping-bag" />
              </span>
              <span>Orders</span>
              <span className="menu-right">
                <i data-lucide="chevron-down" />
              </span>
            </button>
            <button className="menu-item">
              <span className="menu-icon">
                <i data-lucide="box" />
              </span>
              <span>Products</span>
              <span className="menu-right">
                <i data-lucide="chevron-down" />
              </span>
            </button>
            <button className="menu-item">
              <span className="menu-icon">
                <i data-lucide="bar-chart-2" />
              </span>
              <span>Analytics</span>
            </button>
            <button className="menu-item">
              <span className="menu-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M3.5 11.5h6.5l7-3v9l-7-3H3.5v-3z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6.5 14.5l1.5 4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M19.5 9.5c1.6.6 1.6 4.4 0 5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span>Marketing</span>
              <span className="menu-right">
                <i data-lucide="chevron-down" />
              </span>
            </button>
            <button className="menu-item">
              <span className="menu-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M5 6h14a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H9l-4 3v-3H5a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  <circle cx="9" cy="12" r="1.2" fill="currentColor" />
                  <circle cx="12" cy="12" r="1.2" fill="currentColor" />
                  <circle cx="15" cy="12" r="1.2" fill="currentColor" />
                </svg>
              </span>
              <span>Messages</span>
              <span className="menu-right">
                <span className="pill">25</span>
              </span>
            </button>
          </nav>

          <div className="menu-divider" />
          <div className="menu-label">Integrations</div>
          <nav className="menu">
            <button className="menu-item integration jira">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.5l8.5 8.5-8.5 8.5-8.5-8.5L12 2.5z" fill="#2684FF" />
                <path d="M12 6.2l5.8 5.8-5.8 5.8-5.8-5.8L12 6.2z" fill="#B3D4FF" />
              </svg>
              Jira
            </button>
            <button className="menu-item integration slack">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="10.5" y="2" width="3" height="7" rx="1.5" fill="#36C5F0" />
                <rect x="15" y="5" width="7" height="3" rx="1.5" fill="#36C5F0" />
                <rect x="13" y="10.5" width="7" height="3" rx="1.5" fill="#2EB67D" />
                <rect x="10.5" y="15" width="3" height="7" rx="1.5" fill="#2EB67D" />
                <rect x="2" y="10.5" width="7" height="3" rx="1.5" fill="#ECB22E" />
                <rect x="5" y="2" width="3" height="7" rx="1.5" fill="#ECB22E" />
                <rect x="2" y="13" width="7" height="3" rx="1.5" fill="#E01E5A" />
                <rect x="5" y="15" width="3" height="7" rx="1.5" fill="#E01E5A" />
              </svg>
              Slack
            </button>
            <button className="menu-item integration intercom">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="6" fill="#2F80ED" />
                <rect x="7.2" y="7" width="1.8" height="10" rx="0.9" fill="#ffffff" />
                <rect x="11.1" y="6" width="1.8" height="12" rx="0.9" fill="#ffffff" />
                <rect x="15" y="7" width="1.8" height="10" rx="0.9" fill="#ffffff" />
              </svg>
              Intercom
            </button>
          </nav>

          <button className="menu-item logout">
            <span className="menu-icon">
              <i data-lucide="log-out" />
            </span>
            <span>Logout</span>
          </button>
        </aside>

        <section className="main">
          <div className="topbar">
            <div className="topbar-left">
              <button className="icon-button">
                <i data-lucide="arrow-left" />
              </button>
            </div>
            <div className="topbar-center">
              <div className="search">
                <i data-lucide="search" />
                <input placeholder="Search" />
              </div>
            </div>
            <div className="topbar-right">
              <button className="icon-button">
                <i data-lucide="bell" />
                <span className="notify" />
              </button>
              <span className="nav-sep" />
              <div className="balance">
                <div className="balance-label">Your Balance</div>
                <div className="balance-value">$5,456</div>
              </div>
              <span className="nav-sep" />
              <div className="profile">
                <div className="avatar">
                  <span>L</span>
                </div>
                <div className="hello">Hi, Lay</div>
              </div>
            </div>
          </div>

          <div className="header-row">
            <div className="page-title">
              <div className="title-icon">
                <i data-lucide="home" />
              </div>
              <h1>Dashboard</h1>
            </div>
            <div className="header-actions">
              <button className="chip">
                <i data-lucide="calendar" />
                This Month
                <i data-lucide="chevron-down" />
              </button>
              <button className="btn-download">
                <i data-lucide="download" />
                Download Report
              </button>
            </div>
          </div>

          <div className="stat-cards">
            <div className="stat-card">
              <div className="stat-icon soft-purple">
                <i data-lucide="shopping-bag" />
              </div>
              <div className="stat-text">
                <p>Total Sales</p>
                <h3>263k</h3>
              </div>
              <div className="stat-change positive">
                <i data-lucide="arrow-up-right" />
                15.6%
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon soft-blue">
                <i data-lucide="users" />
              </div>
              <div className="stat-text">
                <p>Total Visitors</p>
                <h3>35k</h3>
              </div>
              <div className="stat-change negative">
                <i data-lucide="arrow-down-right" />
                6.2%
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon soft-green">
                <i data-lucide="trending-up" />
              </div>
              <div className="stat-text">
                <p>Total Orders</p>
                <h3>165k</h3>
              </div>
              <div className="stat-change positive">
                <i data-lucide="arrow-up-right" />
                3.5%
              </div>
            </div>
          </div>

          <div className="content-grid">
            <div className="card sessions">
              <div className="card-header">
                <div>
                  <h2>Online Store Sessions</h2>
                  <div className="mini">
                    <div className="mini-icon">
                      <i data-lucide="users" />
                    </div>
                    <div>
                      <span className="mini-label">Visitors</span>
                      <span className="mini-value">68</span>
                    </div>
                  </div>
                </div>
                <button className="chip ghost">View Report</button>
              </div>

              <div className="mini-row">
                <div className="mini-pill">
                  <span>Visitors</span>
                  <span className="up">
                    <i data-lucide="arrow-up-right" />
                    15.6%
                  </span>
                </div>
                <div className="mini-pill">
                  <span>26</span>
                  <span className="down">
                    <i data-lucide="arrow-down-right" />
                    1.6%
                  </span>
                </div>
              </div>

              <div className="chart-wrap">
                <div className="chart-divider" />
                <div className="chart-title">Sessions Over Time</div>
                <div className="chart-actions">
                  <button className="chip">
                    February
                    <i data-lucide="chevron-down" />
                  </button>
                </div>
                <div className="chart-area">
                  <canvas ref={lineRef} />
                </div>
              </div>
            </div>

            <div className="side-stack">
              <div className="promo">
                <div className="promo-content">
                  <h3>Need More Stats?</h3>
                  <p>Upgrade to pro for added benefits.</p>
                  <button className="btn-pro">Go Pro Now</button>
                </div>
                <div className="promo-illustration">
                  <div className="promo-circle" />
                  <div className="promo-arc" />
                  <div className="promo-figure" />
                </div>
              </div>

              <div className="card gauge">
                <div className="card-header">
                  <h2>Conversion</h2>
                </div>
                <div className="gauge-wrap">
                  <canvas ref={gaugeRef} />
                  <div
                    className="gauge-needle"
                    style={{ transform: `translateX(-50%) rotate(${gaugeNeedleAngle}deg)` }}
                  />
                  <div className="gauge-center">
                    <span className="gauge-value">58,19%</span>
                    <span className="gauge-change">
                      <i data-lucide="arrow-up-right" />
                      3.5%
                    </span>
                  </div>
                </div>
                <div className="gauge-footer">
                  <div>
                    <span className="dot green" /> Income
                    <strong>$542,317</strong>
                  </div>
                  <div>
                    <span className="dot orange" /> Expenses
                    <strong>$497,456</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
