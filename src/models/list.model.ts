import { List } from "../types/list";
import { client } from "../config/db";

export const createList = async (listData: List):Promise<List> => {
    const { name, user_id, created_at, updated_at } = listData;
    const result = await client.query<List>(
        `INSERT INTO list (name, user_id, created_at, updated_at )
        VALUES ($1,$2,$3,$4,$5)
        RETURNING *`,
        []
    );
    return result.rows[0];
};

