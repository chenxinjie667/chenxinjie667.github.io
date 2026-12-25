import pandas as pd
import numpy as np

#任务1
df = pd.read_csv("上海餐饮数据.csv", encoding="utf-8-sig")
df_clean = df.copy()
print("原始数据总行数：", len(df_clean))
print(df_clean.head())

#任务2
df_clean = df_clean.dropna(axis=1, how="all")
df_clean = df_clean.drop(columns=["城市"])
df_clean["行政区"] = df_clean["行政区"].str.strip()
print("任务2处理后行数：", len(df_clean))

#任务3
df_clean = df_clean.drop_duplicates()
df_clean = df_clean.drop_duplicates(subset=["类别","行政区","Lng","Lat"], keep="first")
print("任务3处理重复数据后行数：", len(df_clean))

#任务4
df_clean = df_clean.dropna(subset=["类别","行政区"])
df_clean["口味"] = df_clean["口味"].replace(0, np.nan).fillna(df_clean["口味"].median())
df_clean["环境"] = df_clean["环境"].replace(0, np.nan).fillna(df_clean["环境"].median())
df_clean["服务"] = df_clean["服务"].replace(0, np.nan).fillna(df_clean["服务"].median())
print("任务4处理缺失与伪缺失值后行数：", len(df_clean))

#任务5
df_clean = df_clean[(df_clean["Lng"]>=120.85)&(df_clean["Lng"]<=122.12)&(df_clean["Lat"]>=30.68)&(df_clean["Lat"]<=31.88)]
print("任务5处理异常值后行数：", len(df_clean))

#任务6
df_clean.to_excel("上海餐饮_清洗后.xlsx", index=False)
df_clean.to_csv("上海餐饮_清洗后.csv", index=False, encoding="utf-8-sig")
print("最终总行数：", len(df_clean))
