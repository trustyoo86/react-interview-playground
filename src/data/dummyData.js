export const users = [
  {
    id: 1,
    name: 'Kim Minjun',
    email: 'minjun.kim@example.com',
    role: 'admin',
    team: 'Platform',
    active: true,
    joinedAt: '2024-01-18',
    skills: ['React', 'TypeScript', 'Testing Library'],
  },
  {
    id: 2,
    name: 'Lee Seoyeon',
    email: 'seoyeon.lee@example.com',
    role: 'member',
    team: 'Design Systems',
    active: true,
    joinedAt: '2024-04-02',
    skills: ['CSS', 'Storybook', 'Accessibility'],
  },
  {
    id: 3,
    name: 'Park Jiho',
    email: 'jiho.park@example.com',
    role: 'member',
    team: 'Growth',
    active: false,
    joinedAt: '2023-11-09',
    skills: ['React', 'Analytics', 'A/B Testing'],
  },
  {
    id: 4,
    name: 'Choi Hana',
    email: 'hana.choi@example.com',
    role: 'manager',
    team: 'Platform',
    active: true,
    joinedAt: '2022-08-26',
    skills: ['Architecture', 'React', 'Mentoring'],
  },
]

export const products = [
  {
    id: 'p-101',
    name: 'Mechanical Keyboard',
    category: 'Electronics',
    price: 129000,
    rating: 4.7,
    stock: 12,
    tags: ['popular', 'office'],
  },
  {
    id: 'p-102',
    name: 'Noise Cancelling Headphones',
    category: 'Electronics',
    price: 239000,
    rating: 4.4,
    stock: 0,
    tags: ['audio', 'travel'],
  },
  {
    id: 'p-103',
    name: 'Standing Desk Mat',
    category: 'Office',
    price: 59000,
    rating: 4.1,
    stock: 27,
    tags: ['health', 'office'],
  },
  {
    id: 'p-104',
    name: 'Notebook Set',
    category: 'Stationery',
    price: 18000,
    rating: 3.9,
    stock: 43,
    tags: ['writing'],
  },
]

export const posts = [
  {
    id: 1,
    authorId: 1,
    title: 'React rendering checklist',
    body: 'Small components, stable keys, and clear state ownership make UI changes easier to reason about.',
    likes: 21,
    createdAt: '2026-01-10T09:30:00.000Z',
    comments: [
      { id: 101, authorId: 2, body: 'Stable keys are always worth calling out.' },
      { id: 102, authorId: 4, body: 'Good reminder about state ownership.' },
    ],
  },
  {
    id: 2,
    authorId: 2,
    title: 'Accessible form patterns',
    body: 'Labels, validation messages, and keyboard flow should be part of the first implementation.',
    likes: 17,
    createdAt: '2026-02-14T14:15:00.000Z',
    comments: [{ id: 201, authorId: 1, body: 'This is interview-friendly too.' }],
  },
  {
    id: 3,
    authorId: 3,
    title: 'Filtering data in React',
    body: 'Derived lists usually belong in render or memoized selectors, not separate duplicated state.',
    likes: 34,
    createdAt: '2026-03-03T11:45:00.000Z',
    comments: [],
  },
]

export const tasks = [
  {
    id: 1,
    title: 'Build searchable user list',
    status: 'todo',
    priority: 'high',
    assigneeId: 1,
    dueDate: '2026-06-01',
  },
  {
    id: 2,
    title: 'Add product category filters',
    status: 'in-progress',
    priority: 'medium',
    assigneeId: 2,
    dueDate: '2026-06-05',
  },
  {
    id: 3,
    title: 'Create optimistic todo toggle',
    status: 'done',
    priority: 'medium',
    assigneeId: 4,
    dueDate: '2026-05-20',
  },
  {
    id: 4,
    title: 'Handle empty and loading states',
    status: 'todo',
    priority: 'low',
    assigneeId: null,
    dueDate: null,
  },
]

export const notifications = [
  {
    id: 'n-1',
    type: 'mention',
    message: 'Hana mentioned you in a code review.',
    read: false,
    createdAt: '2026-05-21T08:10:00.000Z',
  },
  {
    id: 'n-2',
    type: 'system',
    message: 'Your weekly report is ready.',
    read: true,
    createdAt: '2026-05-20T16:00:00.000Z',
  },
  {
    id: 'n-3',
    type: 'comment',
    message: 'Seoyeon replied to your post.',
    read: false,
    createdAt: '2026-05-19T12:25:00.000Z',
  },
]

export const orderSummary = {
  id: 'order-2026-001',
  customerId: 2,
  items: [
    { productId: 'p-101', quantity: 1 },
    { productId: 'p-104', quantity: 3 },
  ],
  coupon: {
    code: 'INTERVIEW10',
    discountRate: 0.1,
  },
  shippingFee: 3000,
}
