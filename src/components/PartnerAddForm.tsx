"use client";

import React, { useState } from 'react';
import './PartnerAddForm.css';

interface PartnerAddFormProps {
    onClose: () => void;
    onAddSuccess?: () => void;
}

const PartnerAddForm: React.FC<PartnerAddFormProps> = ({ onClose, onAddSuccess }) => {
    const [formData, setFormData] = useState({
        companyName: '',
        personInCharge: '',
        email: '',
        type: '両方',
        availability: '可',
        distributionStatus: '未',
        exchangeDestination: 'ホームページ',
        meeting: '伊佐地',
        notes: ''
    });
    const [loading, setLoading] = useState(false);
    const [isComposing, setIsComposing] = useState(false);

    // 全角英数字・記号・スペースのみを半角に変換する
    const convertToHalfWidth = (str: string) => {
        if (!str) return '';
        return str.replace(/[！-～]/g, (s) => String.fromCharCode(s.charCodeAt(0) - 0xfee0))
            .replace(/　/g, ' '); // 全角スペースを半角へ
    };

    const isZenkakuForbidden = (str: string) => {
        // 全角英数字、全角記号、全角スペースが含まれているかチェック
        return /[！-～　]/.test(str);
    };

    const handleInputChange = (field: string, value: string) => {
        const newValue = isComposing ? value : convertToHalfWidth(value);
        setFormData(prev => ({ ...prev, [field]: newValue }));
    };

    const handleCompositionEnd = (field: string, e: React.CompositionEvent<HTMLInputElement>) => {
        setIsComposing(false);
        const finalValue = convertToHalfWidth(e.currentTarget.value);
        setFormData(prev => ({ ...prev, [field]: finalValue }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // バリデーション（備考以外）
        if (isZenkakuForbidden(formData.companyName)) return alert('会社名の英数字・記号に全角が含まれています。');
        if (isZenkakuForbidden(formData.personInCharge)) return alert('担当者名の英数字・記号に全角が含まれています。');
        if (isZenkakuForbidden(formData.email)) return alert('メールアドレスは半角で入力してください。');

        setLoading(true);
        try {
            const response = await fetch('/api/partners', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                alert(`${formData.companyName} を登録しました！`);
                if (onAddSuccess) onAddSuccess();
                onClose();
            } else {
                const errorData = await response.json();
                alert(`エラーが発生しました: ${errorData.error || '不明なエラー'}`);
            }
        } catch (error) {
            console.error('Failed to add partner:', error);
            alert('サーバーへの接続に失敗しました。');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content glass animate-fade-in">
                <div className="modal-header">
                    <h3>新規パートナー登録</h3>
                    <button className="close-btn" onClick={onClose}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="add-form">
                    <div className="form-group">
                        <label>会社名 <span className="req">*</span></label>
                        <input
                            type="text"
                            required
                            value={formData.companyName}
                            onCompositionStart={() => setIsComposing(true)}
                            onCompositionEnd={(e) => handleCompositionEnd('companyName', e)}
                            onChange={(e) => handleInputChange('companyName', e.target.value)}
                            placeholder="株式会社〇〇"
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>担当者名 <span className="req">*</span></label>
                            <input
                                type="text"
                                required
                                value={formData.personInCharge}
                                onCompositionStart={() => setIsComposing(true)}
                                onCompositionEnd={(e) => handleCompositionEnd('personInCharge', e)}
                                onChange={(e) => handleInputChange('personInCharge', e.target.value)}
                                placeholder="性 名"
                            />
                        </div>
                        <div className="form-group">
                            <label>配信登録先 <span className="req">*</span></label>
                            <input
                                type="email"
                                required
                                value={formData.email}
                                onCompositionStart={() => setIsComposing(true)}
                                onCompositionEnd={(e) => handleCompositionEnd('email', e)}
                                onChange={(e) => handleInputChange('email', e.target.value)}
                                placeholder="example@company.co.jp"
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>案件保有/要員保有</label>
                            <select
                                required
                                value={formData.type}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            >
                                <option value="両方">両方</option>
                                <option value="案件保有">案件保有</option>
                                <option value="要員保有">要員保有</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>配信可否 <span className="req">*</span></label>
                            <select
                                required
                                value={formData.availability}
                                onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                            >
                                <option value="可">可</option>
                                <option value="条件有">条件有</option>
                                <option value="不可">不可</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>交流先 <span className="req">*</span></label>
                            <select
                                required
                                value={formData.exchangeDestination}
                                onChange={(e) => setFormData({ ...formData, exchangeDestination: e.target.value })}
                            >
                                <option value="ホームページ">ホームページ</option>
                                <option value="プラットフォーム">プラットフォーム</option>
                                <option value="交流会">交流会</option>
                                <option value="伊佐地">伊佐地</option>
                                <option value="田安">田安</option>
                                <option value="黒岩">黒岩</option>
                                <option value="フリーランス">フリーランス</option>
                                <option value="その他">その他</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>打合わせ担当 <span className="req">*</span></label>
                            <select
                                required
                                value={formData.meeting}
                                onChange={(e) => setFormData({ ...formData, meeting: e.target.value })}
                            >
                                <option value="伊佐地">伊佐地</option>
                                <option value="田安">田安</option>
                                <option value="黒岩">黒岩</option>
                                <option value="フリーランス">フリーランス</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label>備考 <span className="req">*</span> <span className="sub-label">※企業の特徴、社員数等</span></label>
                        <textarea
                            rows={3}
                            required
                            value={formData.notes}
                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                            placeholder="打ち合わせ内容のメモなど"
                        ></textarea>
                    </div>

                    <div className="form-footer">
                        <p className="security-note">※登録された情報は社員のみが閲覧可能です。</p>
                        <div className="actions">
                            <button type="button" className="cancel-btn" onClick={onClose} disabled={loading}>キャンセル</button>
                            <button type="submit" className="submit-btn primary-btn" disabled={loading}>
                                {loading ? '登録中...' : '登録を完了する'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PartnerAddForm;
