import * as React from "react";
import { StyleSheet } from "react-nativescript";

export function MealPlanScreen() {
    const [selectedDay, setSelectedDay] = React.useState("今日");

    const days = ["月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日", "日曜日"];

    return (
        <scrollView className="bg-gray-50">
            <stackLayout className="p-4">
                <label className="text-2xl mb-4 font-bold text-center text-blue-600">
                    献立プラン
                </label>

                {/* 日付選択 */}
                <scrollView orientation="horizontal" className="mb-4">
                    <stackLayout orientation="horizontal">
                        <button
                            className={`mr-2 px-4 py-2 rounded ${
                                selectedDay === "今日" ? "bg-blue-600 text-white" : "bg-white text-gray-700"
                            }`}
                            onTap={() => setSelectedDay("今日")}
                        >
                            今日
                        </button>
                        {days.map((day, index) => (
                            <button
                                key={index}
                                className={`mr-2 px-4 py-2 rounded ${
                                    selectedDay === day ? "bg-blue-600 text-white" : "bg-white text-gray-700"
                                }`}
                                onTap={() => setSelectedDay(day)}
                            >
                                {day}
                            </button>
                        ))}
                    </stackLayout>
                </scrollView>

                <label className="text-lg mb-3 font-bold text-gray-700">
                    {selectedDay}の献立
                </label>

                {/* 朝食カード */}
                <stackLayout className="bg-white mb-4 rounded-lg p-4">
                    <label className="text-lg font-bold text-blue-500">朝食</label>
                    <stackLayout className="border-l-4 border-blue-200 pl-3">
                        <label className="text-base mb-1">和風トースト</label>
                        <label className="text-sm text-gray-600">カロリー: 320kcal</label>
                        <label className="text-xs text-gray-500">
                            主食 / タンパク質 / 野菜
                        </label>
                    </stackLayout>
                    <button
                        className="bg-blue-100 text-blue-600 rounded p-2 mt-3"
                        onTap={() => alert("朝食の詳細を表示")}
                    >
                        詳細を見る
                    </button>
                </stackLayout>

                {/* 昼食カード */}
                <stackLayout className="bg-white mb-4 rounded-lg p-4">
                    <label className="text-lg font-bold text-green-500">昼食</label>
                    <stackLayout className="border-l-4 border-green-200 pl-3">
                        <label className="text-base mb-1">チキンサラダ</label>
                        <label className="text-sm text-gray-600">カロリー: 450kcal</label>
                        <label className="text-xs text-gray-500">
                            タンパク質 / 野菜 / ドレッシング
                        </label>
                    </stackLayout>
                    <button
                        className="bg-green-100 text-green-600 rounded p-2 mt-3"
                        onTap={() => alert("昼食の詳細を表示")}
                    >
                        詳細を見る
                    </button>
                </stackLayout>

                {/* 夕食カード */}
                <stackLayout className="bg-white mb-4 rounded-lg p-4">
                    <label className="text-lg font-bold text-purple-500">夕食</label>
                    <stackLayout className="border-l-4 border-purple-200 pl-3">
                        <label className="text-base mb-1">鮭の塩焼き定食</label>
                        <label className="text-sm text-gray-600">カロリー: 580kcal</label>
                        <label className="text-xs text-gray-500">
                            主食 / 魚 / 副菜2品
                        </label>
                    </stackLayout>
                    <button
                        className="bg-purple-100 text-purple-600 rounded p-2 mt-3"
                        onTap={() => alert("夕食の詳細を表示")}
                    >
                        詳細を見る
                    </button>
                </stackLayout>

                {/* 栄養バランスカード */}
                <stackLayout className="bg-white rounded-lg p-4">
                    <label className="text-lg font-bold mb-2 text-gray-700">
                        {selectedDay}の栄養バランス
                    </label>
                    <gridLayout rows="auto" columns="*, *, *" className="text-center">
                        <stackLayout col={0}>
                            <label className="text-sm font-bold text-blue-500">タンパク質</label>
                            <label className="text-xs text-gray-600">65g</label>
                        </stackLayout>
                        <stackLayout col={1}>
                            <label className="text-sm font-bold text-green-500">脂質</label>
                            <label className="text-xs text-gray-600">45g</label>
                        </stackLayout>
                        <stackLayout col={2}>
                            <label className="text-sm font-bold text-purple-500">炭水化物</label>
                            <label className="text-xs text-gray-600">280g</label>
                        </stackLayout>
                    </gridLayout>
                </stackLayout>

                {/* 献立変更ボタン */}
                <button
                    className="bg-blue-600 text-white rounded-lg p-4 mt-4"
                    onTap={() => alert("献立の変更機能は開発中です")}
                >
                    献立を変更する
                </button>
            </stackLayout>
        </scrollView>
    );
}
