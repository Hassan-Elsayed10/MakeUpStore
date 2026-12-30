import { db } from '@/db';
import { products, categories, orders } from '@/db/schema';
import { count, eq, sum } from 'drizzle-orm';
import { isAdmin } from '@/lib/auth';
import { AdminDashboardClient } from './AdminDashboardClient';

export default async function AdminPage() {
  let stats = { products: 0, categories: 0, orders: 0, revenue: '0' };

  // The layout shows the login form; never send real figures before that.
  if (!isAdmin()) return <AdminDashboardClient stats={stats} />;

  try {
    const [productCount] = await db.select({ value: count() }).from(products);
    const [categoryCount] = await db.select({ value: count() }).from(categories);
    const [orderCount] = await db.select({ value: count() }).from(orders);
    const [revenueSum] = await db
      .select({ value: sum(orders.total) })
      .from(orders)
      .where(eq(orders.status, 'delivered'));

    stats = {
      products: productCount.value,
      categories: categoryCount.value,
      orders: orderCount.value,
      revenue: revenueSum.value || '0',
    };
  } catch {
    // DB might not be ready
  }

  return <AdminDashboardClient stats={stats} />;
}
