import React, { useState } from "react"
import { Sparkles, Dice6, Clock, X } from "lucide-react"
import { oracleTables, rollOracle, oracleCategories } from "../data/oracles"
import { OracleResult } from "../types"

interface OraclePanelProps {
  onRollComplete?: (result: string) => void
}

const OraclePanel: React.FC<OraclePanelProps> = ({ onRollComplete }) => {
  const [selectedCategory, setSelectedCategory] = useState("Yes/No")
  const [selectedOracle, setSelectedOracle] = useState(oracleTables[0].id)
  const [result, setResult] = useState<string | null>(null)
  const [rolling, setRolling] = useState(false)
  const [history, setHistory] = useState<OracleResult[]>([])

  const filteredOracles = oracleTables.filter((oracle) => oracle.category === selectedCategory)

  React.useEffect(() => {
    if (filteredOracles.length > 0) {
      setSelectedOracle(filteredOracles[0].id)
    }
  }, [selectedCategory, filteredOracles])

  const handleRoll = () => {
    setRolling(true)

    setTimeout(() => {
      const rolledResult = rollOracle(selectedOracle)
      const oracle = oracleTables.find((o) => o.id === selectedOracle)

      setResult(rolledResult)
      setRolling(false)

      const newResult: OracleResult = {
        tableName: oracle?.name || "Unknown",
        result: rolledResult,
        timestamp: new Date(),
      }
      setHistory([newResult, ...history.slice(0, 9)])

      if (onRollComplete && oracle) {
        onRollComplete(`${oracle.name}: ${rolledResult}`)
      }
    }, 300)
  }

  const clearResult = () => {
    setResult(null)
  }

  const clearHistory = () => {
    setHistory([])
  }

  return (
    <div className="space-y-4">
      {/* Oracle Tools */}
      <div className="card bg-linear-to-br from-warning/20 to-error/20 shadow-xl border-2 border-warning/30">
        <div className="card-body">
          <h3 className="card-title">
            <Sparkles className="w-5 h-5 text-warning" />
            Oracle Tables
          </h3>

          {/* Category Selection */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Category</span>
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="select select-bordered"
            >
              {oracleCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Oracle Selection */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Oracle Table</span>
            </label>
            <select
              value={selectedOracle}
              onChange={(e) => setSelectedOracle(e.target.value)}
              className="select select-bordered"
            >
              {filteredOracles.map((oracle) => (
                <option key={oracle.id} value={oracle.id}>
                  {oracle.name}
                </option>
              ))}
            </select>
          </div>

          {/* Roll Button */}
          <button onClick={handleRoll} disabled={rolling} className="btn btn-warning gap-2">
            <Dice6 className={`w-5 h-5 ${rolling ? "animate-spin" : ""}`} />
            {rolling ? "Rolling..." : "Roll Oracle"}
          </button>

          {/* Result Display */}
          {result && (
            <div className="alert alert-warning relative">
              <button
                onClick={clearResult}
                className="absolute top-2 right-2 btn btn-ghost btn-xs btn-circle"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="w-full pr-8">
                <div className="text-xs opacity-70 mb-1">Result:</div>
                <div className="text-xl font-bold">{result}</div>
              </div>
            </div>
          )}

          {/* Possible Results Preview */}
          <div className="collapse collapse-arrow bg-base-200">
            <input type="checkbox" />
            <div className="collapse-title text-sm font-medium">Possible results</div>
            <div className="collapse-content">
              <div className="flex flex-wrap gap-1">
                {oracleTables
                  .find((o) => o.id === selectedOracle)
                  ?.options.map((option, idx) => (
                    <div key={idx} className="badge badge-sm badge-ghost">
                      {option}
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Roll History */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <div className="flex items-center justify-between">
            <h3 className="card-title">
              <Clock className="w-5 h-5" />
              Recent Rolls
            </h3>
            {history.length > 0 && (
              <button onClick={clearHistory} className="btn btn-ghost btn-xs">
                Clear
              </button>
            )}
          </div>

          <div className="space-y-2 max-h-64 overflow-y-auto">
            {history.length === 0 ? (
              <p className="text-center text-base-content/50 text-sm py-4">No rolls yet</p>
            ) : (
              history.map((roll, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-primary truncate">
                        {roll.tableName}
                      </div>
                      <div className="font-semibold">{roll.result}</div>
                    </div>
                    <div className="text-xs text-base-content/50">
                      {roll.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default OraclePanel
