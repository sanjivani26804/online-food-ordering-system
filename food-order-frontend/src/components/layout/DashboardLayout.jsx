export default function DashboardLayout({ children }) {
  return (
    <div style={styles.wrapper}>
      {children}
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    background: "#f5f7fa",
    padding: "30px"
  }
};
