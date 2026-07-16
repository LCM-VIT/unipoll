import axios from "axios";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function createPoll(question: string) {
  const result = await pool.query("insert into polls(question) values($1) returning id", [question]);
  await axios.post("https://events.internal.lcm-vit.dev/polls", { poll_id: result.rows[0].id, queue: "nats.polls.events" });
  return result.rows[0].id;
}
