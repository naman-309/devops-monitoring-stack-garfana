# Node.js Monitoring with Prometheus & Grafana

This project monitors a local Node.js server using **Prometheus** (to collect metrics) and **Grafana** (to display graphs/dashboards). Both Prometheus and Grafana run inside **Docker Compose**.

---

## 1. How the System Works (Architecture)

1. **Node.js App (Port `8000`)**: Runs on your Windows host machine (outside Docker) and exposes live metrics at `http://localhost:8000/metrics`.
2. **Prometheus (Port `9090`)**: Runs inside Docker as service `prom-server`. Every `4 seconds`, it scrapes (reads) `/metrics` from your Node.js app using `host.docker.internal:8000`.
3. **Grafana (Port `3000`)**: Runs inside Docker as service `grafana` on the **same Docker network** as Prometheus. It queries Prometheus using the internal service name `http://prom-server:9090`.

```text
[Node.js App on Windows :8000]
            ▲
            │ scrapes [http://host.docker.internal:8000/metrics](http://host.docker.internal:8000/metrics) (every 4s)
            │
[Prometheus in Docker (prom-server :9090)]
            ▲
            │ queries http://prom-server:9090
            │
[Grafana in Docker (grafana :3000)]