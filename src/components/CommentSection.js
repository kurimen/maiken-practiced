// src/components/CommentSection.js

import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, onSnapshot, query, orderBy } from 'firebase/firestore';

const CommentSection = () => {
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);

  // コメントをFirestoreに送信する関数
  const handleAddComment = async (e) => {
    e.preventDefault();
    if (comment.trim() === '') return;

    try {
      // 'comments'コレクションに新しいドキュメントを追加
      await addDoc(collection(db, 'comments'), {
        text: comment,
        createdAt: new Date(), // 投稿日時
        author: 'ゲストユーザー', // 仮の投稿者名
      });
      setComment(''); // 入力フィールドをクリア
    } catch (e) {
      console.error('Error adding document: ', e);
    }
  };

  // Firestoreからコメント履歴を取得する
  useEffect(() => {
    // 'comments'コレクションを投稿日時順に取得するクエリ
    const q = query(collection(db, 'comments'), orderBy('createdAt', 'desc'));

    // リアルタイムでデータを監視
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const commentsArray = [];
      querySnapshot.forEach((doc) => {
        commentsArray.push({ ...doc.data(), id: doc.id });
      });
      setComments(commentsArray);
    });

    // コンポーネントのクリーンアップ
    return () => unsubscribe();
  }, []);

  return (
    <div>
      <h2>コメントを投稿する</h2>
      <form onSubmit={handleAddComment}>
        <input
          type="text"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="コメントを入力してください"
        />
        <button type="submit">投稿</button>
      </form>

      ---

      <h2>コメント履歴</h2>
      <ul>
        {comments.map((c) => (
          <li key={c.id}>
            <strong>{c.author}</strong> ({c.createdAt.toDate().toLocaleString()}): {c.text}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CommentSection;