import React, { useState, useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { TrendingUp, Info, Eye, EyeOff, Activity, ShieldAlert } from 'lucide-react';

export interface StockCycleData {
  cycleId: string;
  cycleLabel: string;
  cycleShort: string;
  price: number;
  narrative: string;
}

export interface StockDefinition {
  id: string;
  name: string;
  ticker: string;
  color: string;
  category: string;
  description: string;
  history: StockCycleData[];
}

export const STOCKS_DATA: StockDefinition[] = [
  {
    id: 'infy',
    name: 'InfyTech Services',
    ticker: 'INFY',
    color: '#3B82F6', // Royal Blue
    category: 'Information Technology',
    description: 'India\'s premier software services exporter. Highly sensitive to global client technology budget cycles.',
    history: [
      { cycleId: 'c1', cycleLabel: 'Cycle 1: Base Launch', cycleShort: 'Base', price: 1500, narrative: 'Initial trading baseline aligned with steady export pipeline.' },
      { cycleId: 'c2', cycleLabel: 'Cycle 2: Macro Stability', cycleShort: 'Stability', price: 1580, narrative: 'Strong quarterly contract extensions in direct banking and cloud architectures.' },
      { cycleId: 'c3', cycleLabel: 'Cycle 3: Health Crisis Shock', cycleShort: 'Crisis', price: 1340, narrative: 'Global client freezes technology budgets. Offshore travel wanes, impacting short-term margin ratios.' },
      { cycleId: 'c4', cycleLabel: 'Cycle 4: Policy Reform', cycleShort: 'Reform', price: 1670, narrative: 'Massive recovery triggered by sudden remote-collaboration digital migrations.' },
      { cycleId: 'c5', cycleLabel: 'Cycle 5: Tech Innovation', cycleShort: 'AI Boom', price: 1920, narrative: 'Launch of bespoke Generative AI sovereign consulting partnerships raises valuation cap.' },
      { cycleId: 'c6', cycleLabel: 'Cycle 6: Long-term ESG', cycleShort: 'ESG', price: 1860, narrative: 'Slight consolidation due to overall industrial green transition audits.' }
    ]
  },
  {
    id: 'reliance',
    name: 'Reliance Clean Energy',
    ticker: 'RELIANCE',
    color: '#10B981', // Emerald Green
    category: 'Green Renewables & Energy',
    description: 'A colossal oil-to-chemicals conglomerate actively pivoting towards massive hydrogen and solar arrays.',
    history: [
      { cycleId: 'c1', cycleLabel: 'Cycle 1: Base Launch', cycleShort: 'Base', price: 2200, narrative: 'Base valuation backed by traditional petrochemical cash flow guarantees.' },
      { cycleId: 'c2', cycleLabel: 'Cycle 2: Macro Stability', cycleShort: 'Stability', price: 2280, narrative: 'Commissioning of a brand new solar cell gigafactory on the outskirts of Gujarat.' },
      { cycleId: 'c3', cycleLabel: 'Cycle 3: Health Crisis Shock', cycleShort: 'Crisis', price: 2050, narrative: 'Severe industrial demand slump compresses global petroleum crack margins momentarily.' },
      { cycleId: 'c4', cycleLabel: 'Cycle 4: Policy Reform', cycleShort: 'Reform', price: 2480, narrative: 'Indian government passes a sweeping green hydrogen credit bill. Speculative capital floods.' },
      { cycleId: 'c5', cycleLabel: 'Cycle 5: Tech Innovation', cycleShort: 'AI Boom', price: 2720, narrative: 'Commercial scale solid-state battery patents registered, validating long-term moats.' },
      { cycleId: 'c6', cycleLabel: 'Cycle 6: Long-term ESG', cycleShort: 'ESG', price: 2950, narrative: 'Upgraded to premium sovereign ESG indices. Capital allocations secure steady peak levels.' }
    ]
  },
  {
    id: 'sfb',
    name: 'State Finance Bank',
    ticker: 'SFB',
    color: '#F59E0B', // Amber / Gold
    category: 'Commercial Banking & SFC',
    description: 'A conservative value banking stock. Offers reliable dividends and serves as a portfolio safety protector.',
    history: [
      { cycleId: 'c1', cycleLabel: 'Cycle 1: Base Launch', cycleShort: 'Base', price: 480, narrative: 'Solid retail credit base established with lower loan-to-value allocations.' },
      { cycleId: 'c2', cycleLabel: 'Cycle 2: Macro Stability', cycleShort: 'Stability', price: 495, narrative: 'Net Interest Margin (NIM) stabilizes at a healthy 4.2% on regional mortgage portfolios.' },
      { cycleId: 'c3', cycleLabel: 'Cycle 3: Health Crisis Shock', cycleShort: 'Crisis', price: 410, narrative: 'Audits warn of non-performing asset (NPA) rise on small medical businesses. Reserves expanded.' },
      { cycleId: 'c4', cycleLabel: 'Cycle 4: Policy Reform', cycleShort: 'Reform', price: 515, narrative: 'Central Bank slashes repo rates, easing credit costs and boosting regional recovery.' },
      { cycleId: 'c5', cycleLabel: 'Cycle 5: Tech Innovation', cycleShort: 'AI Boom', price: 530, narrative: 'Seamless mobile banking rollout reduces physical bank-footprint operational overhead.' },
      { cycleId: 'c6', cycleLabel: 'Cycle 6: Long-term ESG', cycleShort: 'ESG', price: 565, narrative: 'Outstanding portfolio alignment with small agrarian financial micro-trust grants.' }
    ]
  },
  {
    id: 'tata',
    name: 'Tata AutoCorp',
    ticker: 'TATA',
    color: '#EF4444', // Red
    category: 'Automotive & EV Logistics',
    description: 'An aggressive leader in electric vehicles and mass cargo logistics. Volatile but highly innovative.',
    history: [
      { cycleId: 'c1', cycleLabel: 'Cycle 1: Base Launch', cycleShort: 'Base', price: 580, narrative: 'Strong pre-order booking data for flagship electric passenger sports utility vehicle.' },
      { cycleId: 'c2', cycleLabel: 'Cycle 2: Macro Stability', cycleShort: 'Stability', price: 640, narrative: 'Secures primary manufacturing contracts in collaboration with southern state logistic channels.' },
      { cycleId: 'c3', cycleLabel: 'Cycle 3: Health Crisis Shock', cycleShort: 'Crisis', price: 500, narrative: 'Critical raw-metal semiconductor supply chain crunch forces production shift halts.' },
      { cycleId: 'c4', cycleLabel: 'Cycle 4: Policy Reform', cycleShort: 'Reform', price: 790, narrative: 'Passage of localized tax exemptions on zero-emission transport solutions.' },
      { cycleId: 'c5', cycleLabel: 'Cycle 5: Tech Innovation', cycleShort: 'AI Boom', price: 980, narrative: 'Pilot trials of adaptive AI level-3 autonomous driving assist modules receive clearance.' },
      { cycleId: 'c6', cycleLabel: 'Cycle 6: Long-term ESG', cycleShort: 'ESG', price: 1060, narrative: 'Achieves milestone zero-waste-water discharge operations across entire production line.' }
    ]
  },
  {
    id: 'nifty',
    name: 'Nifty Growth Index',
    ticker: 'NIFTY50',
    color: '#6B7280', // Charcoal/Gray
    category: 'Composite Mutual Index',
    description: 'A high-index composite tracking the top performing diversified businesses. Embodies index investing principles.',
    history: [
      { cycleId: 'c1', cycleLabel: 'Cycle 1: Base Launch', cycleShort: 'Base', price: 1750, narrative: 'Represents the combined base of 50 blue-chip entities aligned with macro GDP.' },
      { cycleId: 'c2', cycleLabel: 'Cycle 2: Macro Stability', cycleShort: 'Stability', price: 1830, narrative: 'Gentle positive growth mirroring systemic agricultural and service sector momentum.' },
      { cycleId: 'c3', cycleLabel: 'Cycle 3: Health Crisis Shock', cycleShort: 'Crisis', price: 1620, narrative: 'Market-wide correction. Diversification mitigates heavy downside, showing lower drawdown than individual stock variables.' },
      { cycleId: 'c4', cycleLabel: 'Cycle 4: Policy Reform', cycleShort: 'Reform', price: 1940, narrative: 'Swift macro recovery sparked by broad-based national infrastructure investment packages.' },
      { cycleId: 'c5', cycleLabel: 'Cycle 5: Tech Innovation', cycleShort: 'AI Boom', price: 2150, narrative: 'Strong tech and industrial tech re-ratings drive index valuations upward.' },
      { cycleId: 'c6', cycleLabel: 'Cycle 6: Long-term ESG', cycleShort: 'ESG', price: 2300, narrative: 'Stable, long-term steady accumulation reflecting broad national economic resilience.' }
    ]
  }
];

export default function StockHistoryChart() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  
  // Selection and dimension states
  const [selectedStocks, setSelectedStocks] = useState<string[]>(['infy', 'reliance', 'nifty']);
  const [activeCycleIndex, setActiveCycleIndex] = useState<number>(2); // Default to Crisis (index 2 / Cycle 3)
  const [hoveredPoint, setHoveredPoint] = useState<{ stockTicker: string; cycleId: string; price: number; x: number; y: number } | null>(null);
  const [dimensions, setDimensions] = useState({ width: 680, height: 350 });

  // Update dynamic container width on resize safely (ResizeObserver constraint)
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const { width } = entries[0].contentRect;
      setDimensions({
        width: Math.max(width, 320),
        height: 350
      });
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Redraw D3 line chart on state / dimension changes
  useEffect(() => {
    if (!svgRef.current) return;
    
    // 1. Initial cleanup
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    // 2. Filter visible stocks
    const visibleStocks = STOCKS_DATA.filter(s => selectedStocks.includes(s.id));
    if (visibleStocks.length === 0) {
      // If no stocks selected, render blank info screen inside SVG
      svg.append("text")
        .attr("x", dimensions.width / 2)
        .attr("y", dimensions.height / 2)
        .attr("text-anchor", "middle")
        .attr("class", "font-sans text-xs fill-gray-400 font-medium")
        .text("Please toggle at least one stock metric to map the ledger coordinates.");
      return;
    }

    // 3. Spacing parameters
    const margin = { top: 30, right: 45, bottom: 45, left: 65 };
    const chartWidth = dimensions.width - margin.left - margin.right;
    const chartHeight = dimensions.height - margin.top - margin.bottom;

    // 4. Scales
    // Cycles list is identical across all datasets
    const cyclesList = STOCKS_DATA[0].history.map(h => h.cycleLabel);
    
    const xScale = d3.scalePoint<string>()
      .domain(cyclesList)
      .range([0, chartWidth])
      .padding(0.1);

    // Compute min and max across all active stocks
    const allPrices: number[] = [];
    visibleStocks.forEach(st => {
      st.history.forEach(pt => allPrices.push(pt.price));
    });
    const minPrice = d3.min(allPrices) || 300;
    const maxPrice = d3.max(allPrices) || 3000;
    const buffer = (maxPrice - minPrice) * 0.15 || 50;

    const yScale = d3.scaleLinear()
      .domain([Math.max(0, minPrice - buffer), maxPrice + buffer])
      .range([chartHeight, 0]);

    // 5. Root Group
    const g = svg.append("g")
      .attr("transform", `translate(${margin.left}, ${margin.top})`);

    // 6. Draw Grid Lines (Clean and modern dashboard feeling)
    const yTicks = yScale.ticks(6);
    g.append("g")
      .attr("class", "grid-lines")
      .selectAll("line")
      .data(yTicks)
      .enter()
      .append("line")
      .attr("x1", 0)
      .attr("x2", chartWidth)
      .attr("y1", d => yScale(d))
      .attr("y2", d => yScale(d))
      .attr("stroke", "#F3F4F6")
      .attr("stroke-width", 1);

    // Vertical step markers
    g.append("g")
      .attr("class", "v-grid-lines")
      .selectAll("line")
      .data(cyclesList)
      .enter()
      .append("line")
      .attr("x1", d => xScale(d) || 0)
      .attr("x2", d => xScale(d) || 0)
      .attr("y1", 0)
      .attr("y2", chartHeight)
      .attr("stroke", "#F9FAFB")
      .attr("stroke-width", 1);

    // Highlight vertical band for the actively selected Cycle
    const activeCycleLabel = cyclesList[activeCycleIndex];
    const activeXOffset = xScale(activeCycleLabel) || 0;
    g.append("line")
      .attr("x1", activeXOffset)
      .attr("x2", activeXOffset)
      .attr("y1", 0)
      .attr("y2", chartHeight)
      .attr("stroke", "#C5A059")
      .attr("stroke-width", 1.5)
      .attr("stroke-dasharray", "4,4")
      .attr("opacity", 0.7);

    g.append("rect")
      .attr("x", activeXOffset - 12)
      .attr("y", 0)
      .attr("width", 24)
      .attr("height", chartHeight)
      .attr("fill", "#C5A059")
      .attr("opacity", 0.04);

    // 7. X-Axis Layout
    const xAxis = d3.axisBottom(xScale)
      .tickFormat(d => d.replace(/Cycle\s\d:\s/, ''));
    
    g.append("g")
      .attr("transform", `translate(0, ${chartHeight})`)
      .call(xAxis)
      .attr("font-family", "inherit")
      .selectAll("text")
      .attr("font-family", "JetBrains Mono, monospace")
      .attr("font-size", "8.5px")
      .attr("fill", "#6B7280")
      .attr("dy", "12");

    g.selectAll(".domain")
      .attr("stroke", "#E5E7EB")
      .attr("stroke-width", 1);
    g.selectAll(".tick line")
      .attr("stroke", "#E5E7EB");

    // 8. Y-Axis Layout
    const yAxis = d3.axisLeft(yScale)
      .ticks(6)
      .tickFormat(d => `₹${Number(d).toLocaleString()}`);

    g.append("g")
      .call(yAxis)
      .selectAll("text")
      .attr("font-family", "JetBrains Mono, monospace")
      .attr("font-size", "8.5px")
      .attr("fill", "#6B7280");

    g.selectAll(".domain").attr("stroke", "none");
    g.selectAll(".tick line").attr("stroke", "none");

    // 9. Line & Area generators
    const lineGenerator = d3.line<any>()
      .x(d => xScale(d.cycleLabel) || 0)
      .y(d => yScale(d.price))
      .curve(d3.curveMonotoneX);

    // Draw gradients and paths for each active stock
    visibleStocks.forEach(st => {
      const gradientId = `area-gradient-${st.id}`;
      
      // Gradient def definition
      const defs = svg.append("defs");
      const linearGradient = defs.append("linearGradient")
        .attr("id", gradientId)
        .attr("x1", "0%")
        .attr("y1", "0%")
        .attr("x2", "0%")
        .attr("y2", "100%");

      linearGradient.append("stop")
        .attr("offset", "0%")
        .attr("stop-color", st.color)
        .attr("stop-opacity", 0.15);

      linearGradient.append("stop")
        .attr("offset", "100%")
        .attr("stop-color", st.color)
        .attr("stop-opacity", 0.0);

      // Area generator
      const areaGenerator = d3.area<any>()
        .x(d => xScale(d.cycleLabel) || 0)
        .y0(chartHeight)
        .y1(d => yScale(d.price))
        .curve(d3.curveMonotoneX);

      // Render Area under the curve
      g.append("path")
        .datum(st.history)
        .attr("class", `area area-${st.id}`)
        .attr("d", areaGenerator)
        .attr("fill", `url(#${gradientId})`);

      // Render Line path
      g.append("path")
        .datum(st.history)
        .attr("class", `line line-${st.id}`)
        .attr("fill", "none")
        .attr("stroke", st.color)
        .attr("stroke-width", 2)
        .attr("d", lineGenerator);

      // Render static active cycle highlight dots
      const activeDataPoint = st.history[activeCycleIndex];
      const activeX = xScale(activeDataPoint.cycleLabel) || 0;
      const activeY = yScale(activeDataPoint.price);

      g.append("circle")
        .attr("cx", activeX)
        .attr("cy", activeY)
        .attr("r", 5)
        .attr("fill", st.color)
        .attr("stroke", "white")
        .attr("stroke-width", 1.5)
        .attr("class", "shadow-sm");

      // Draw interactive vertices for hover triggers
      const nodes = g.selectAll(`.nodes-${st.id}`)
        .data(st.history)
        .enter()
        .append("g")
        .attr("class", `nodes-${st.id}`);

      nodes.append("circle")
        .attr("cx", d => xScale(d.cycleLabel) || 0)
        .attr("cy", d => yScale(d.price))
        .attr("r", 8)
        .attr("fill", "transparent")
        .attr("class", "cursor-pointer")
        .on("mouseover", function(event, d) {
          const mX = xScale(d.cycleLabel) || 0;
          const mY = yScale(d.price);
          
          setHoveredPoint({
            stockTicker: st.ticker,
            cycleId: d.cycleId,
            price: d.price,
            x: mX + margin.left,
            y: mY + margin.top
          });
          
          // Magnify hover dot
          d3.select(this.parentNode as any).append("circle")
            .attr("cx", mX)
            .attr("cy", mY)
            .attr("r", 6)
            .attr("fill", st.color)
            .attr("stroke", "white")
            .attr("stroke-width", 1.5)
            .attr("class", "temp-magnified-node pointer-events-none");
        })
        .on("mouseout", function() {
          setHoveredPoint(null);
          g.selectAll(".temp-magnified-node").remove();
        });
    });

  }, [selectedStocks, activeCycleIndex, dimensions.width]);

  const toggleStock = (id: string) => {
    if (selectedStocks.includes(id)) {
      setSelectedStocks(selectedStocks.filter(item => item !== id));
    } else {
      setSelectedStocks([...selectedStocks, id]);
    }
  };

  const cycles = STOCKS_DATA[0].history;

  return (
    <div className="bg-white border border-[#E5E5E0] overflow-hidden flex flex-col" id="d3-market-terminal">
      {/* Header Panel */}
      <div className="bg-[#1A1A1A] p-4 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-800 gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C5A059] animate-pulse"></span>
            <h4 className="font-serif text-sm tracking-wide font-extrabold text-[#C5A059]">
              📈 D3 MULTI-CYCLE LEDGER COMPARATOR
            </h4>
          </div>
          <p className="text-[10px] text-gray-400 font-mono mt-0.5 uppercase tracking-tight">
            Classroom Trading Sandbox / Interactive Volatility Analysis
          </p>
        </div>
        
        {/* Cycle Slider Controls */}
        <div className="flex items-center gap-2.5 bg-gray-900 border border-gray-800 p-1.5 px-3">
          <label className="text-[9px] font-mono font-bold text-gray-400 uppercase">
            Active Cycle Window:
          </label>
          <div className="flex gap-1">
            {cycles.map((cy, idx) => (
              <button
                key={cy.cycleId}
                onClick={() => setActiveCycleIndex(idx)}
                type="button"
                className={`w-5 h-5 text-[10px] font-mono leading-none rounded-none border text-center transition-all cursor-pointer ${
                  activeCycleIndex === idx 
                    ? 'bg-[#C5A059] text-white border-[#C5A059] font-bold' 
                    : 'bg-transparent text-gray-400 border-gray-800 hover:border-gray-700'
                }`}
                title={cy.cycleLabel}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
        {/* Left Side: Dynamic D3 Visualizer */}
        <div className="lg:col-span-8 p-4 relative" ref={containerRef}>
          
          {/* Custom absolute hover tooltip */}
          {hoveredPoint && (
            <div 
              className="absolute z-10 bg-black text-white p-2 border border-[#C5A059] text-[10px] font-mono space-y-0.5 pointer-events-none roundedshadow-md max-w-[150px]"
              style={{ 
                left: `${hoveredPoint.x + 10}px`, 
                top: `${hoveredPoint.y - 45}px` 
              }}
            >
              <div className="font-extrabold text-[#C5A059] flex justify-between gap-2 border-b border-gray-800 pb-0.5 mb-1 text-[9px]">
                <span>{hoveredPoint.stockTicker}</span>
                <span>Active node</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Valuation:</span>
                <span className="font-bold">₹{hoveredPoint.price.toLocaleString()}</span>
              </div>
            </div>
          )}

          {/* D3 Canvas container */}
          <div className="w-full bg-gray-50/50 border border-gray-100 flex items-center justify-center p-1 overflow-hidden">
            <svg 
              ref={svgRef} 
              width={dimensions.width} 
              height={dimensions.height} 
              className="max-w-full"
            />
          </div>

          {/* Interactive Checklist Legends */}
          <div className="flex flex-wrap gap-2.5 mt-3 justify-center">
            {STOCKS_DATA.map((st) => {
              const isActive = selectedStocks.includes(st.id);
              return (
                <button
                  key={st.id}
                  onClick={() => toggleStock(st.id)}
                  type="button"
                  className={`p-1.5 px-3 flex items-center gap-2 border border-gray-200 hover:border-gray-300 transition-all font-sans text-xs cursor-pointer ${
                    isActive 
                      ? 'bg-white font-semibold text-gray-800 shadow-xs' 
                      : 'bg-gray-50/60 text-gray-400'
                  }`}
                >
                  <span 
                    className="w-2.5 h-2.5 border border-white shrink-0 shadow-inner" 
                    style={{ backgroundColor: isActive ? st.color : '#D1D5DB' }}
                  />
                  <span>{st.name}</span>
                  <span className="font-mono text-[9px] bg-gray-150 p-0.5 tracking-wide text-gray-500 font-normal">
                    {st.ticker}
                  </span>
                  {isActive ? (
                    <Eye className="w-3.5 h-3.5 text-gray-400 ml-1 shrink-0" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5 text-gray-300 ml-1 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Narrative Audit Ledger */}
        <div className="lg:col-span-4 p-4 flex flex-col justify-between bg-gray-50/20 space-y-4">
          <div className="space-y-4">
            <div className="border-b border-gray-200 pb-2 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-[#C5A059]" />
              <h5 className="font-serif text-xs uppercase tracking-wider text-brand-navy font-bold">
                Cycle Incident Report
              </h5>
            </div>

            {/* Selected Cycle info card */}
            <div className="p-3.5 bg-white border border-[#E5E5E0] shadow-2xs space-y-2">
              <div className="flex justify-between items-center bg-gray-50 p-1.5 font-mono text-[10px]">
                <strong className="text-gray-700 font-extrabold uppercase">
                  ACTIVE FRAME:
                </strong>
                <span className="text-[#A58039] font-bold">
                  {cycles[activeCycleIndex].cycleLabel}
                </span>
              </div>
              
              <p className="text-[11px] leading-relaxed text-gray-650 font-light font-sans">
                Below are the regional and global asset price fluctuations tabulated during this simulation cycle. Review how different risks affect individual corporations differently compared to index strategies.
              </p>
            </div>

            {/* Mini ledger tracking items for selected cycle */}
            <div className="space-y-2 text-xs">
              <div className="bg-[#1A1A1A] text-[#C5A059] font-mono text-[9px] p-2 tracking-wider uppercase font-bold text-center">
                Fluctuation Breakdown by Asset
              </div>
              <div className="divide-y divide-gray-150 max-h-[160px] overflow-y-auto pr-1">
                {STOCKS_DATA.map(st => {
                  const pt = st.history[activeCycleIndex];
                  const previousPt = activeCycleIndex > 0 ? st.history[activeCycleIndex - 1] : null;
                  const percentChange = previousPt 
                    ? Math.round(((pt.price - previousPt.price) / previousPt.price) * 100) 
                    : 0;

                  const isVisible = selectedStocks.includes(st.id);

                  return (
                    <div 
                      key={st.id} 
                      className={`py-2 transition-opacity ${isVisible ? 'opacity-100' : 'opacity-40'}`}
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: st.color }} />
                          <span className="font-extrabold text-brand-navy">{st.name}</span>
                        </div>
                        <div className="font-mono text-right text-[11px]">
                          <span className="font-bold text-gray-800">₹{pt.price.toLocaleString()}</span>
                          {previousPt && (
                            <span className={`text-[9px] ml-1.5 font-bold ${percentChange >= 0 ? 'text-emerald-800' : 'text-red-700'}`}>
                              {percentChange >= 0 ? '+' : ''}{percentChange}%
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-[10px] text-gray-450 leading-relaxed font-light mt-0.5 italic pl-3">
                        {pt.narrative}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="bg-amber-50/50 border border-amber-200 p-3 flex gap-2 items-start text-[10px] leading-normal text-amber-900 font-sans">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <strong className="font-semibold text-amber-950">Volatility Lesson:</strong> Individual equities like INFY and TATA suffer sharp 15-20% drops during systemic shocks, whereas broad indexed options (NIFTY50) distribute volatile impacts, proving diversification's structural protection of parent capital reserves.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
