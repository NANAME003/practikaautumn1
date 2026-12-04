import NavItem from "./NavItem.jsx";

function Navigation() {
  const navigationItems = [
    {
      label: "Главная",
      path: "/",
    },
    {
      label: "Услуги",
      path: "/services",
    },
    {
      label: "Заявка",
      path: "/request",
    },
    {
      label: "Статус ремонта",
      path: "/status",
    },
  ];

  return (
    <nav className="flex flex-col gap-6 lg:flex-row">
      {navigationItems.map((item) => (
        <NavItem key={item.path} label={item.label} path={item.path} />
      ))}
    </nav>
  );
}

export default Navigation;
