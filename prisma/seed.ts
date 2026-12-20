import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import {PrismaClient} from "../generated/prisma/client";

const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

const img = (id: string) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=500&q=80`;

const books = [
    { title: "Atomic Habits", author: "James Clear", priceCents: 1149, stock: 45, category: "Self-Help", imageUrl: img("photo-1531346878377-a5be20888e57"), description: "Transform your life with tiny changes that lead to remarkable results." },
    { title: "The Silent Patient", author: "Alex Michaelides", priceCents: 1299, stock: 32, category: "Mystery", imageUrl: img("photo-1544947950-fa07a98d237f"), description: "A gripping psychological thriller about a woman who refuses to speak." },
    { title: "Educated", author: "Tara Westover", priceCents: 1499, stock: 28, category: "Biography", imageUrl: img("photo-1589998059171-988d887df646"), description: "A memoir about a woman who grows up in a survivalist family and eventually escapes." },
    { title: "The Midnight Library", author: "Matt Haig", priceCents: 1099, stock: 50, category: "Fiction", imageUrl: img("photo-1541963463532-d68292c34b19"), description: "Between life and death exists the Midnight Library." },
    { title: "Dune", author: "Frank Herbert", priceCents: 1399, stock: 22, category: "Science Fiction", imageUrl: img("photo-1589998059171-988d887df646"), description: "A stunning blend of adventure and mysticism, environmentalism and politics." },
];

async function main() {
    if ((await prisma.book.count()) > 0) return; // only seed an empty table
    await prisma.book.createMany({ data: books });
}

main().finally(() => prisma.$disconnect());