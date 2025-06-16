import { ICreateList, List } from "../types/list";
import { client } from "../config/db";

export const createList = async (listData: ICreateList):Promise<List> => {
    const { name, user_id } = listData;
    const result = await client.query<List>(
        `INSERT INTO list (name, user_id )
        VALUES ($1,$2)
        RETURNING *`,
        [name, user_id]
    );
    return result.rows[0];
};

