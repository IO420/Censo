"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import styles from "./pregunta2.module.scss";
import Cookies from "js-cookie";
import ToggleButton from "../Toggle/ToggleButton";
type OsEntry = {
  os: string;
  count: number;
  isTotal?: boolean;
};

type PlatformKey =
  | "pc-desktop"
  | "apple-desktop"
  | "pc-laptop"
  | "apple-laptop"
  | "servers";

type PlatformData = Record<PlatformKey, OsEntry[]>;

const PLATFORM_LABELS: Record<PlatformKey, string> = {
  "pc-desktop": "Computadoras de escritorio Plataforma PC",
  "apple-desktop": "Computadoras de escritorio Plataforma Apple",
  "pc-laptop": "Computadoras portátiles Plataforma PC",
  "apple-laptop": "Computadoras portátiles Plataforma Apple",
  servers: "Servidores de alto rendimiento",
};
interface RawOsEntry {
  sistema_operativo: string;
  total: string;
}

function transformPlatform(raw: RawOsEntry[]): OsEntry[] {
  const order: Record<string, number> = {
    "Windows 11": 1,
    "Windows 10": 2,
    "Windows 7/8": 3,
    "Windows XP/Vista": 4,
    Linux: 5,

    "MAC OS (SEQUOIA)": 6,
    "Mac OS (13 - Ventura, 14 - Sonoma)": 7,
    "Mac OS X (Mojave, Catalina, 11 - Big Sur, 12 - Monterrey)": 8,
    "Mac OS X (Snow Leopard, Lion, Mountain Lion, Mavericks)": 9,
    "Mac OS X (Yosemite, El Capitan, Sierra, High Sierra)": 10,

    "Chrome OS": 11,

    "Linux (CentOS, Fedora, Ubuntu, Red Hat Enterprise, entre otros)": 12,
    "UNIX (AIX, MAC OS SERVER, SOLARIS, ENTRE OTROS)": 13,

    "Windows Server 2022/2023": 14,
    "Windows Server 2016/2019": 15,
    "Windows Server 2008/2012": 16,
    "Windows Server 2000/2003": 17,
  };

  function cleanName(rawName: string): string {
    return rawName
      .normalize("NFKD")
      .replace(/\u00A0/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // mapeamos y limpiamos antes del sort
  const rows: OsEntry[] = raw.map((item) => {
    const cleaned = cleanName(item.sistema_operativo);
    return {
      os: cleaned,
      count: Number(item.total),
    };
  });

  rows.sort((a, b) => {
    const orderA = (order as Record<string, number>)[a.os] ?? 999;
    const orderB = (order as Record<string, number>)[b.os] ?? 999;
    return orderA - orderB;
  });

  const total = rows.reduce((acc, r) => acc + r.count, 0);

  rows.push({
    os: "Total",
    count: total,
    isTotal: true,
  });

  return rows;
}

export default function Pregunta2() {
  const [activeTab, setActiveTab] = useState<PlatformKey>("pc-desktop");
  const [data, setData] = useState<PlatformData | null>(null);
  const [loading, setLoading] = useState(true);

  const cargarDatos = async (baja: boolean) => {
    const token = Cookies.get("token");
    const headers = { Authorization: `Bearer ${token}` };

    const body = baja ? ["BAJA"] : ["EN DESUSO", "EN USO"];
    axios
      .post(
        `${process.env.NEXT_PUBLIC_API_URL}/equipos/reporte/tipoEquipos_sistemasOperativos`,
        body,
        { headers }
      )
      .then((res) => {
        const json = res.data;

        const formatted: PlatformData = {
          "pc-desktop": transformPlatform(json[0]),
          "apple-desktop": transformPlatform(json[1]),
          "pc-laptop": transformPlatform(json[2]),
          "apple-laptop": transformPlatform(json[3]),
          servers: transformPlatform(json[4]),
        };

        setData(formatted);
      })
      .catch((err) => console.error("Error cargando datos", err))
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    cargarDatos(false);
  }, []);

  if (loading)
    return (
      <div className={styles.container_P1}>
        <div className={styles["contenedor-censo_p1"]}>
          Censo de equipos de cómputo - Sitema Operativo
        </div>

        <div className={styles["pregunta-cuadro_p1"]}>
          Número de sistemas Operativos por cada categoría y perfil de usuario.
          <ToggleButton
            onChange={(estado) => {
              cargarDatos(estado);
            }}
          />
        </div>
        <div>Cargando datos...</div>
      </div>
    );

  if (!data)
    return (
      <div className={styles.container_P1}>
        <div className={styles["contenedor-censo_p1"]}>
          Censo de equipos de cómputo - Sitema Operativo
        </div>

        <div className={styles["pregunta-cuadro_p1"]}>
          Número de sistemas Operativos por cada categoría y perfil de usuario.
          <ToggleButton
            onChange={(estado) => {
              cargarDatos(estado);
            }}
          />
        </div>
        <div className={styles.scanView_P3}>Error al cargar los datos.</div>
      </div>
    );

  const currentData = data[activeTab];

  return (
    <div className={styles.container_P1}>
      <div className={styles["contenedor-censo_p1"]}>
        Censo de equipos de cómputo - Sitema Operativo
      </div>

      <div className={styles["pregunta-cuadro_p1"]}>
        Número de sistemas Operativos por cada categoría y perfil de usuario.
        <ToggleButton
          onChange={(estado) => {
            cargarDatos(estado);
          }}
        />
      </div>
      <div className={styles.scanView_P1}>
        <div className={styles["main-content_P1"]}>
          {/* Tabs */}
          <div className={styles.tabs_P1}>
            {Object.entries(PLATFORM_LABELS).map(([key, label]) => (
              <button
                key={key}
                className={`${styles.tab_P1} ${
                  activeTab === key ? styles.active_P1 : ""
                }`}
                onClick={() => setActiveTab(key as PlatformKey)}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Tabla */}
          <div className={styles["data-table_P1"]}>
            {currentData.map((item, index) => (
              <div
                key={index}
                className={`${styles["data-row_P1"]} ${
                  item.isTotal ? styles["total-row_P1"] : ""
                }`}
              >
                <div className={styles["os-name_P1"]}>{item.os}</div>
                <div className={styles["count-box_P1"]}>{item.count}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
