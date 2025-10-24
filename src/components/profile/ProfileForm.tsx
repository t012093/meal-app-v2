import * as React from "react";
import { StyleSheet } from "react-nativescript";

export function ProfileForm() {
    const [name, setName] = React.useState("");
    const [age, setAge] = React.useState("");
    const [height, setHeight] = React.useState("");
    const [weight, setWeight] = React.useState("");

    return (
        <scrollView className="bg-gray-50">
            <stackLayout className="p-4">
                <label className="text-2xl mb-6 font-bold text-center text-blue-600">
                    プロフィール設定
                </label>

                {/* 名前入力 */}
                <stackLayout className="bg-white mb-4 rounded-lg p-4">
                    <label className="text-sm font-bold text-gray-700 mb-2">名前</label>
                    <textField
                        className="border border-gray-300 rounded p-2"
                        text={name}
                        hint="お名前を入力してください"
                        onTextChange={(args: any) => setName(args.value)}
                    />
                </stackLayout>

                {/* 年齢入力 */}
                <stackLayout className="bg-white mb-4 rounded-lg p-4">
                    <label className="text-sm font-bold text-gray-700 mb-2">年齢</label>
                    <textField
                        className="border border-gray-300 rounded p-2"
                        text={age}
                        hint="年齢を入力してください"
                        keyboardType="number"
                        onTextChange={(args: any) => setAge(args.value)}
                    />
                </stackLayout>

                {/* 身長入力 */}
                <stackLayout className="bg-white mb-4 rounded-lg p-4">
                    <label className="text-sm font-bold text-gray-700 mb-2">身長 (cm)</label>
                    <textField
                        className="border border-gray-300 rounded p-2"
                        text={height}
                        hint="身長を入力してください"
                        keyboardType="number"
                        onTextChange={(args: any) => setHeight(args.value)}
                    />
                </stackLayout>

                {/* 体重入力 */}
                <stackLayout className="bg-white mb-4 rounded-lg p-4">
                    <label className="text-sm font-bold text-gray-700 mb-2">体重 (kg)</label>
                    <textField
                        className="border border-gray-300 rounded p-2"
                        text={weight}
                        hint="体重を入力してください"
                        keyboardType="number"
                        onTextChange={(args: any) => setWeight(args.value)}
                    />
                </stackLayout>

                {/* 保存ボタン */}
                <button
                    className="bg-blue-600 text-white rounded-lg p-4 mt-4"
                    onTap={() => {
                        console.log("プロフィール保存:", { name, age, height, weight });
                        alert("プロフィールを保存しました");
                    }}
                >
                    保存
                </button>

                {/* 現在の情報表示 */}
                {name && (
                    <stackLayout className="bg-white rounded-lg p-4 mt-6">
                        <label className="text-lg font-bold mb-3 text-gray-700">現在の情報</label>
                        <label className="text-sm text-gray-600 mb-1">名前: {name}</label>
                        <label className="text-sm text-gray-600 mb-1">年齢: {age}歳</label>
                        <label className="text-sm text-gray-600 mb-1">身長: {height}cm</label>
                        <label className="text-sm text-gray-600">体重: {weight}kg</label>
                    </stackLayout>
                )}
            </stackLayout>
        </scrollView>
    );
}
