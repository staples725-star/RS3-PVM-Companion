import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Users,
  Mic,
  Shield,
  Swords,
  Flame,
  Skull,
  Star,
  Settings,
  Radio,
  Clock3,
  CheckCircle2,
  Filter,
  ChevronRight,
} from "lucide-react";

const encounters = [
  { family: "Classic", name: "King Black Dragon", modes: ["Normal"], teamSizes: [1, 2, 3], enrage: false, roles: ["DPS"] },
  { family: "Classic", name: "Nex", modes: ["Normal"], teamSizes: [1, 2, 3, 4, 5], enrage: false, roles: ["DPS", "Base", "Learner"] },
  { family: "God Wars 1", name: "General Graardor", modes: ["Normal", "Hard"], teamSizes: [1, 2, 3, 4, 5], enrage: false, roles: ["DPS", "Tank"] },
  { family: "God Wars 1", name: "Kree'arra", modes: ["Normal", "Hard"], teamSizes: [1, 2, 3, 4, 5], enrage: false, roles: ["DPS", "Base"] },
  { family: "Heart of Gielinor", name: "Vindicta & Gorvek", modes: ["Normal", "Challenge"], teamSizes: [1, 2], enrage: false, roles: ["DPS", "Learner"] },
  { family: "Spider / Enrage", name: "Araxxor / Araxxi", modes: ["Normal"], teamSizes: [1, 2], enrage: true, roles: ["DPS", "Learner"], extra: ["Path 1", "Path 2", "Path 3"] },
  { family: "Spider / Enrage", name: "Telos", modes: ["Enrage"], teamSizes: [1], enrage: true, roles: ["Learner", "Claims", "Streaking"] },
  { family: "Elite Dungeons", name: "Temple of Aminishi - Full Run", modes: ["Story", "Normal"], teamSizes: [1, 2, 3], enrage: false, roles: ["DPS", "Learner"] },
  { family: "Raids", name: "Beastmaster Durzag", modes: ["Normal"], teamSizes: [7, 8, 9, 10], enrage: false, roles: ["Base", "DPS", "PT", "Learner"] },
  { family: "Raids", name: "Yakamaru", modes: ["Normal"], teamSizes: [7, 8, 9, 10], enrage: false, roles: ["Base", "DPS", "North", "Poison", "Learner"] },
  { family: "Large Group", name: "Nex: Angel of Death", modes: ["Normal"], teamSizes: [4, 5, 6, 7], enrage: false, roles: ["Base", "DPS", "Learner"] },
  { family: "Large Group", name: "Vorago", modes: ["Normal", "Hard"], teamSizes: [1, 2, 3, 4, 5, 6, 7], enrage: false, roles: ["Base", "Bomb", "TL5", "DPS", "Learner"] },
  { family: "Large Group", name: "Solak", modes: ["Normal"], teamSizes: [1, 2, 3, 4, 5, 6, 7], enrage: false, roles: ["Base", "DPS", "Learner"] },
  { family: "EGWD", name: "Kerapac, the Bound", modes: ["Normal", "Hard"], teamSizes: [1, 2, 3], enrage: false, roles: ["DPS", "Learner"] },
  { family: "EGWD", name: "Croesus", modes: ["Normal"], teamSizes: [1, 2, 4], enrage: false, roles: ["Mining", "Fishing", "Hunter", "Woodcutting", "Mid", "Learner"] },
  { family: "EGWD", name: "Arch-Glacor", modes: ["Normal", "Hard"], teamSizes: [1, 2, 3, 4, 5], enrage: true, roles: ["Learner", "DPS", "Streaking"], extra: ["0 Mechanics", "1 Mechanics", "3 Mechanics", "5 Mechanics"] },
  { family: "EGWD", name: "TzKal-Zuk", modes: ["Normal", "Hard"], teamSizes: [1], enrage: false, roles: ["Learner", "Cape Run", "Flawless"] },
  { family: "EGWD", name: "Zamorak, Lord of Chaos", modes: ["Normal", "Enrage"], teamSizes: [1, 2, 3, 4, 5], enrage: true, roles: ["Base", "DPS", "Learner"] },
  { family: "Necromancy", name: "Hermod", modes: ["Normal"], teamSizes: [1], enrage: false, roles: ["Learner", "Farm"] },
  { family: "Necromancy", name: "Rasial", modes: ["Normal"], teamSizes: [1], enrage: false, roles: ["Learner", "Farm"] },
  { family: "Vorkath", name: "Zemouregal & Vorkath", modes: ["Normal", "Hard"], teamSizes: [1, 2, 3], enrage: false, roles: ["DPS", "Learner"] },
  { family: "Sanctum of Rebirth", name: "Sanctum of Rebirth - Full Run", modes: ["Normal", "Hard"], teamSizes: [1, 2, 3, 4], enrage: false, roles: ["DPS", "Learner", "Farm"] },
  { family: "Sanctum of Rebirth", name: "Nakatra", modes: ["Normal", "Hard"], teamSizes: [1, 2, 3, 4], enrage: false, roles: ["DPS", "Learner"] },
];

const queuePlayers = [
  { rsn: "xPure Necro", role: "DPS", badge: "Ready", mic: true, learner: false },
  { rsn: "Croe4Mid", role: "Learner", badge: "Queued", mic: false, learner: true },
  { rsn: "AOD Base Jen", role: "Base", badge: "Ready", mic: true, learner: false },
  { rsn: "StreakLord7", role: "Streaking", badge: "Inspecting", mic: true, learner: false },
];

const enrageBrackets = ["0-99%", "100-299%", "300-499%", "500-999%", "1000%+"];
const experienceLevels = ["Any", "Learner", "Some KC", "Experienced", "Speed / Sweat"];
const goals = ["Money", "Log", "Reaper", "Practice", "First Kill", "Achievement", "Speed"];

function Chip({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        borderRadius: 999,
        border: active ? "1px solid #7dd3fc" : "1px solid #334155",
        background: active ? "rgba(34,211,238,.18)" : "rgba(15,23,42,.8)",
        color: active ? "#e0f2fe" : "#cbd5e1",
        padding: "8px 12px",
        fontSize: 12,
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div style={styles.statCard}>
      <div style={styles.statLabel}>
        {icon}
        <span>{label}</span>
      </div>
      <div style={styles.statValue}>{value}</div>
    </div>
  );
}

function LobbyRow({ player }) {
  return (
    <div style={styles.lobbyRow}>
      <div>
        <div style={{ fontWeight: 700, color: "#e0f2fe" }}>{player.rsn}</div>
        <div style={{ fontSize: 11, color: "#7dd3fc", letterSpacing: 1 }}>{player.role.toUpperCase()}</div>
      </div>
      <div style={styles.badge}>{player.badge}</div>
      <Mic size={16} color={player.mic ? "#7dd3fc" : "#475569"} />
      {player.learner ? <Star size={16} color="#fcd34d" /> : <CheckCircle2 size={16} color="#86efac" />}
    </div>
  );
}

export default function App() {
  const [search, setSearch] = useState("");
  const [family, setFamily] = useState("All");
  const [selectedBoss, setSelectedBoss] = useState(encounters[encounters.length - 1]);
  const [selectedMode, setSelectedMode] = useState("Hard");
  const [selectedTeam, setSelectedTeam] = useState(2);
  const [selectedEnrage, setSelectedEnrage] = useState("300-499%");
  const [selectedExperience, setSelectedExperience] = useState("Experienced");
  const [selectedGoal, setSelectedGoal] = useState("Money");
  const [voiceRequired, setVoiceRequired] = useState(true);
  const [learnersWelcome, setLearnersWelcome] = useState(false);

  const families = useMemo(() => ["All", ...Array.from(new Set(encounters.map((e) => e.family)))], []);

  const filtered = encounters.filter((boss) => {
    const matchesSearch = boss.name.toLowerCase().includes(search.toLowerCase());
    const matchesFamily = family === "All" || boss.family === family;
    return matchesSearch && matchesFamily;
  });

  return (
    <div style={styles.page}>
      <div style={styles.layout}>
        <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} style={styles.leftCol}>
          <div style={styles.panel}>
            <div style={styles.heroBox}>
              <div style={styles.heroTiny}>UNSC FIRETEAM</div>
              <div style={styles.heroTitle}>Boss Queue</div>
              <div style={styles.heroSub}>RS3 matchmaking prototype</div>
            </div>

            {[
              [Search, "Find Fireteam"],
              [Users, "Custom Lobbies"],
              [Clock3, "Recent Players"],
              [Star, "Bookmarks"],
              [Skull, "Boss Browser"],
              [Settings, "Settings"],
            ].map(([Icon, label], idx) => (
              <button key={label} style={idx === 0 ? styles.navButtonActive : styles.navButton}>
                <Icon size={16} />
                <span>{label}</span>
              </button>
            ))}

            <div style={styles.statusBox}>
              <div style={styles.heroTiny}>STATUS</div>
              <div style={{ fontWeight: 700, marginTop: 8 }}>Queue service online</div>
              <div style={{ fontSize: 12, opacity: 0.8 }}>3,481 players active</div>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} style={styles.centerCol}>
          <div style={styles.panel}>
            <div style={styles.topHeader}>
              <div>
                <div style={styles.heroTiny}>SEARCHING / LOBBY PREVIEW</div>
                <div style={styles.mainTitle}>{selectedBoss.name}</div>
                <div style={{ color: "#94a3b8", marginTop: 4 }}>{selectedBoss.family} · Halo-style matchmaking lobby concept</div>
              </div>
              <div style={styles.queueState}>
                <div style={styles.heroTiny}>QUEUE STATE</div>
                <div style={{ fontSize: 24, fontWeight: 800, marginTop: 6 }}>SEARCHING...</div>
                <div style={{ fontSize: 12, color: "#cbd5e1" }}>ETA 00:18</div>
              </div>
            </div>

            <div style={styles.setupGrid}>
              <div style={styles.bigCard}>
                <div style={styles.sectionLabel}><Radio size={14} /> FIRETEAM SETUP</div>

                <div style={{ marginTop: 16 }}>
                  <div style={styles.subLabel}>MODE</div>
                  <div style={styles.chipWrap}>
                    {selectedBoss.modes.map((mode) => (
                      <Chip key={mode} active={selectedMode === mode} onClick={() => setSelectedMode(mode)}>
                        {mode}
                      </Chip>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop: 16 }}>
                  <div style={styles.subLabel}>TEAM SIZE</div>
                  <div style={styles.chipWrap}>
                    {selectedBoss.teamSizes.map((size) => (
                      <Chip key={size} active={selectedTeam === size} onClick={() => setSelectedTeam(size)}>
                        {size}-man
                      </Chip>
                    ))}
                  </div>
                </div>

                {selectedBoss.enrage && (
                  <div style={{ marginTop: 16 }}>
                    <div style={styles.subLabel}>ENRAGE BRACKET</div>
                    <div style={styles.chipWrap}>
                      {enrageBrackets.map((bracket) => (
                        <Chip key={bracket} active={selectedEnrage === bracket} onClick={() => setSelectedEnrage(bracket)}>
                          {bracket}
                        </Chip>
                      ))}
                    </div>
                  </div>
                )}

                {selectedBoss.extra && (
                  <div style={{ marginTop: 16 }}>
                    <div style={styles.subLabel}>ENCOUNTER OPTIONS</div>
                    <div style={styles.chipWrap}>
                      {selectedBoss.extra.map((extra) => (
                        <Chip key={extra}>{extra}</Chip>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div style={styles.sideCard}>
                <div style={styles.sectionLabel}><Filter size={14} /> QUEUE FILTERS</div>

                <div style={{ marginTop: 16 }}>
                  <div style={styles.subLabel}>EXPERIENCE</div>
                  <select value={selectedExperience} onChange={(e) => setSelectedExperience(e.target.value)} style={styles.select}>
                    {experienceLevels.map((level) => <option key={level}>{level}</option>)}
                  </select>
                </div>

                <div style={{ marginTop: 16 }}>
                  <div style={styles.subLabel}>GOAL</div>
                  <select value={selectedGoal} onChange={(e) => setSelectedGoal(e.target.value)} style={styles.select}>
                    {goals.map((goal) => <option key={goal}>{goal}</option>)}
                  </select>
                </div>

                <label style={styles.toggleRow}>
                  <div>
                    <div style={{ fontWeight: 600 }}>Voice required</div>
                    <div style={styles.toggleSub}>Mic check before invite</div>
                  </div>
                  <input type="checkbox" checked={voiceRequired} onChange={(e) => setVoiceRequired(e.target.checked)} />
                </label>

                <label style={styles.toggleRow}>
                  <div>
                    <div style={{ fontWeight: 600 }}>Learners welcome</div>
                    <div style={styles.toggleSub}>Allow low-KC players</div>
                  </div>
                  <input type="checkbox" checked={learnersWelcome} onChange={(e) => setLearnersWelcome(e.target.checked)} />
                </label>
              </div>
            </div>

            <div style={styles.statGrid}>
              <StatCard icon={<Shield size={14} />} label="CURRENT TEAM TARGET" value={`${selectedTeam}/${Math.max(...selectedBoss.teamSizes)} slots`} />
              <StatCard icon={<Flame size={14} />} label="ENRAGE PREFERENCE" value={selectedBoss.enrage ? selectedEnrage : "N/A"} />
              <StatCard icon={<Swords size={14} />} label="RUN OBJECTIVE" value={selectedGoal} />
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 18 }}>
              <button style={styles.primaryButton}>Queue Fireteam</button>
              <button style={styles.secondaryButton}>Create Custom Lobby</button>
              <button style={styles.secondaryButton}>Save Preset</button>
            </div>
          </div>

          <div style={{ ...styles.panel, marginTop: 16 }}>
            <div style={styles.sectionTabs}>
              <div style={styles.tabActive}>Queue Roster</div>
              <div style={styles.tab}>Role Filters</div>
              <div style={styles.tab}>Encounter Notes</div>
            </div>

            <div style={{ marginTop: 16, display: "grid", gap: 12 }}>
              {queuePlayers.map((player) => <LobbyRow key={player.rsn} player={player} />)}
            </div>

            <div style={{ marginTop: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
              {selectedBoss.roles.map((role) => <Chip key={role}>{role}</Chip>)}
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} style={styles.rightCol}>
          <div style={styles.panel}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: "#e0f2fe" }}>Boss Browser</div>
              <div style={styles.badge}>{filtered.length} encounters</div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 160px", gap: 12, marginTop: 12 }}>
              <div style={styles.searchWrap}>
                <Search size={16} color="#64748b" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search bosses..."
                  style={styles.searchInput}
                />
              </div>

              <select value={family} onChange={(e) => setFamily(e.target.value)} style={styles.select}>
                {families.map((group) => <option key={group}>{group}</option>)}
              </select>
            </div>

            <div style={styles.browserList}>
              {filtered.map((boss) => {
                const active = selectedBoss.name === boss.name;
                return (
                  <button
                    key={boss.name}
                    onClick={() => {
                      setSelectedBoss(boss);
                      setSelectedMode(boss.modes[0]);
                      setSelectedTeam(boss.teamSizes[0]);
                    }}
                    style={active ? styles.browserItemActive : styles.browserItem}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: 12 }}>
                      <div>
                        <div style={{ fontWeight: 700, color: "#f8fafc" }}>{boss.name}</div>
                        <div style={{ fontSize: 11, letterSpacing: 1, color: "#94a3b8", marginTop: 4 }}>{boss.family.toUpperCase()}</div>
                      </div>
                      <ChevronRight size={16} color={active ? "#7dd3fc" : "#64748b"} />
                    </div>

                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
                      {boss.modes.map((mode) => (
                        <div key={mode} style={styles.miniTag}>{mode}</div>
                      ))}
                      <div style={styles.miniTag}>
                        {Math.min(...boss.teamSizes)}-{Math.max(...boss.teamSizes)} players
                      </div>
                      {boss.enrage && <div style={{ ...styles.miniTag, borderColor: "#f59e0b", color: "#fde68a" }}>Enrage</div>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "radial-gradient(circle at top, #163a6b 0%, #08101d 35%, #020617 100%)",
    color: "#e2e8f0",
    fontFamily: "Inter, Arial, sans-serif",
    padding: 24,
    boxSizing: "border-box",
  },
  layout: {
    maxWidth: 1500,
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "260px minmax(0, 1fr) 420px",
    gap: 16,
  },
  leftCol: { minWidth: 0 },
  centerCol: { minWidth: 0 },
  rightCol: { minWidth: 0 },
  panel: {
    background: "rgba(2, 6, 23, 0.72)",
    border: "1px solid rgba(34, 211, 238, 0.18)",
    borderRadius: 24,
    padding: 18,
    boxShadow: "0 20px 50px rgba(8, 47, 73, 0.25)",
  },
  heroBox: {
    borderRadius: 18,
    border: "1px solid rgba(34,211,238,.18)",
    background: "rgba(6,182,212,.08)",
    padding: 16,
    marginBottom: 16,
  },
  heroTiny: {
    fontSize: 11,
    letterSpacing: 3,
    color: "#67e8f9",
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 800,
    marginTop: 8,
    color: "#ecfeff",
  },
  heroSub: {
    marginTop: 6,
    fontSize: 14,
    color: "#cbd5e1",
  },
  navButton: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: 10,
    borderRadius: 18,
    border: "1px solid #1e293b",
    background: "rgba(15,23,42,.7)",
    color: "#cbd5e1",
    padding: "14px 16px",
    marginBottom: 10,
    cursor: "pointer",
    fontSize: 14,
  },
  navButtonActive: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: 10,
    borderRadius: 18,
    border: "1px solid rgba(125,211,252,.55)",
    background: "rgba(6,182,212,.12)",
    color: "#ecfeff",
    padding: "14px 16px",
    marginBottom: 10,
    cursor: "pointer",
    fontSize: 14,
  },
  statusBox: {
    marginTop: 16,
    borderRadius: 18,
    border: "1px solid rgba(74,222,128,.18)",
    background: "rgba(34,197,94,.08)",
    padding: 16,
  },
  topHeader: {
    display: "flex",
    justifyContent: "space-between",
    gap: 16,
    alignItems: "start",
    flexWrap: "wrap",
  },
  mainTitle: {
    marginTop: 8,
    fontSize: 40,
    fontWeight: 900,
    color: "#ecfeff",
    lineHeight: 1.05,
  },
  queueState: {
    borderRadius: 18,
    border: "1px solid rgba(34,211,238,.18)",
    background: "rgba(6,182,212,.08)",
    padding: "14px 16px",
    minWidth: 170,
    textAlign: "right",
  },
  setupGrid: {
    display: "grid",
    gridTemplateColumns: "1.2fr .8fr",
    gap: 14,
    marginTop: 18,
  },
  bigCard: {
    borderRadius: 22,
    border: "1px solid rgba(34,211,238,.18)",
    background: "linear-gradient(135deg, rgba(8,47,73,.85), rgba(15,23,42,.92))",
    padding: 18,
  },
  sideCard: {
    borderRadius: 22,
    border: "1px solid rgba(34,211,238,.18)",
    background: "rgba(15,23,42,.84)",
    padding: 18,
  },
  sectionLabel: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 11,
    letterSpacing: 2.5,
    color: "#67e8f9",
  },
  subLabel: {
    marginBottom: 8,
    fontSize: 11,
    letterSpacing: 2,
    color: "#94a3b8",
  },
  chipWrap: {
    display: "flex",
    gap: 8,
    flexWrap: "wrap",
  },
  select: {
    width: "100%",
    borderRadius: 14,
    border: "1px solid #334155",
    background: "rgba(2,6,23,.75)",
    color: "#f8fafc",
    padding: "12px 14px",
    fontSize: 14,
  },
  toggleRow: {
    marginTop: 14,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    borderRadius: 16,
    border: "1px solid #1e293b",
    background: "rgba(2,6,23,.65)",
    padding: "12px 14px",
  },
  toggleSub: {
    fontSize: 12,
    color: "#94a3b8",
    marginTop: 3,
  },
  statGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 12,
    marginTop: 18,
  },
  statCard: {
    borderRadius: 18,
    border: "1px solid rgba(34,211,238,.14)",
    background: "rgba(15,23,42,.82)",
    padding: 16,
  },
  statLabel: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 11,
    letterSpacing: 2,
    color: "#67e8f9",
  },
  statValue: {
    marginTop: 10,
    fontSize: 24,
    fontWeight: 800,
    color: "#ecfeff",
  },
  primaryButton: {
    border: "none",
    borderRadius: 18,
    background: "#67e8f9",
    color: "#082f49",
    padding: "13px 18px",
    fontWeight: 800,
    cursor: "pointer",
  },
  secondaryButton: {
    border: "1px solid rgba(34,211,238,.24)",
    borderRadius: 18,
    background: "rgba(6,182,212,.08)",
    color: "#ecfeff",
    padding: "13px 18px",
    fontWeight: 700,
    cursor: "pointer",
  },
  sectionTabs: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 8,
  },
  tab: {
    borderRadius: 16,
    padding: "12px 14px",
    background: "rgba(15,23,42,.82)",
    color: "#94a3b8",
    textAlign: "center",
    border: "1px solid #1e293b",
  },
  tabActive: {
    borderRadius: 16,
    padding: "12px 14px",
    background: "rgba(6,182,212,.14)",
    color: "#ecfeff",
    textAlign: "center",
    border: "1px solid rgba(125,211,252,.35)",
  },
  lobbyRow: {
    display: "grid",
    gridTemplateColumns: "1fr auto auto auto",
    gap: 12,
    alignItems: "center",
    borderRadius: 18,
    border: "1px solid rgba(34,211,238,.12)",
    background: "rgba(2,6,23,.72)",
    padding: "14px 16px",
  },
  badge: {
    borderRadius: 999,
    border: "1px solid rgba(34,211,238,.28)",
    background: "rgba(6,182,212,.08)",
    color: "#e0f2fe",
    padding: "6px 10px",
    fontSize: 12,
  },
  searchWrap: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    borderRadius: 16,
    border: "1px solid #334155",
    background: "rgba(15,23,42,.82)",
    padding: "0 12px",
  },
  searchInput: {
    width: "100%",
    background: "transparent",
    border: "none",
    outline: "none",
    color: "#f8fafc",
    padding: "12px 0",
    fontSize: 14,
  },
  browserList: {
    marginTop: 14,
    display: "grid",
    gap: 10,
    maxHeight: "72vh",
    overflowY: "auto",
    paddingRight: 4,
  },
  browserItem: {
    width: "100%",
    borderRadius: 18,
    border: "1px solid #1e293b",
    background: "rgba(15,23,42,.72)",
    padding: 16,
    textAlign: "left",
    cursor: "pointer",
  },
  browserItemActive: {
    width: "100%",
    borderRadius: 18,
    border: "1px solid rgba(125,211,252,.55)",
    background: "rgba(6,182,212,.12)",
    padding: 16,
    textAlign: "left",
    cursor: "pointer",
  },
  miniTag: {
    borderRadius: 999,
    border: "1px solid #334155",
    background: "rgba(2,6,23,.72)",
    color: "#cbd5e1",
    padding: "5px 9px",
    fontSize: 11,
  },
};