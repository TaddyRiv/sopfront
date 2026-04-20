import Layout from "../components/Layout";

export default function Dashboard() {
  return (
    <Layout>
      <h1>Dashboard</h1>

      <div className="cards">
        

        <div className="card">
          <h3>Clientes</h3>
          <p>120</p>
        </div>

        <div className="card">
          <h3>Productos</h3>
          <p>58</p>
        </div>

        <div className="card">
          <h3>Ingresos</h3>
          <p>$12,500</p>
        </div>
      </div>

      <div className="chart">
        <h3>Reporte de ventas</h3>
        <div className="fake-chart"></div>
      </div>
    </Layout>
  );
}