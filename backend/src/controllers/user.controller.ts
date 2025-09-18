import { Request, Response } from 'express';

export const getUsers = (req: Request, res: Response) => {
  res.json({ message: 'Get all users' });
};

export const getUserById = (req: Request, res: Response) => {
  res.json({ message: `Get user with ID ${req.params.id}` });
};
