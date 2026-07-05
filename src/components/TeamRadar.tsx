'use client';

import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import type { Team } from '@/lib/types';

interface TeamRadarProps {
  team: Team;
  compareTeam?: Team;
  size?: number;
}

export function TeamRadar({ team, compareTeam, size = 280 }: TeamRadarProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;
    d3.select(svgRef.current).selectAll('*').remove();

    const dimensions = ['进攻', '防守', '中场', '经验', '状态'] as const;
    const keys: (keyof Team['stats'])[] = ['attack', 'defense', 'midfield', 'experience', 'form'];

    const margin = 40;
    const radius = (size - margin * 2) / 2;
    const cx = size / 2;
    const cy = size / 2;

    const svg = d3.select(svgRef.current)
      .attr('width', size)
      .attr('height', size)
      .append('g')
      .attr('transform', `translate(${cx},${cy})`);

    // Scales
    const angleScale = d3.scalePoint()
      .domain(dimensions)
      .range([0, 2 * Math.PI]);

    const radiusScale = d3.scaleLinear()
      .domain([0, 100])
      .range([0, radius]);

    // Background grid
    [20, 40, 60, 80, 100].forEach(v => {
      const points = dimensions.map((_, i) => {
        const angle = angleScale(dimensions[i])! - Math.PI / 2;
        return [radiusScale(v) * Math.cos(angle), radiusScale(v) * Math.sin(angle)];
      });

      svg.append('polygon')
        .attr('points', points.map(p => p.join(',')).join(' '))
        .attr('fill', 'none')
        .attr('stroke', 'rgba(255,255,255,0.06)')
        .attr('stroke-width', 1);

      // Labels
      if (v === 100) {
        svg.append('text')
          .attr('x', points[0][0] + 10)
          .attr('y', points[0][1])
          .text('100')
          .attr('fill', '#475569')
          .attr('font-size', 9);
      }
    });

    // Axis lines
    dimensions.forEach(d => {
      const angle = angleScale(d)! - Math.PI / 2;
      svg.append('line')
        .attr('x1', 0).attr('y1', 0)
        .attr('x2', radius * Math.cos(angle))
        .attr('y2', radius * Math.sin(angle))
        .attr('stroke', 'rgba(255,255,255,0.08)')
        .attr('stroke-width', 1);

      svg.append('text')
        .attr('x', (radius + 16) * Math.cos(angle))
        .attr('y', (radius + 16) * Math.sin(angle))
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .text(d)
        .attr('fill', '#94A3B8')
        .attr('font-size', 11)
        .attr('font-weight', 500);
    });

    // Draw team polygon
    const drawTeam = (teamData: Team, color: string, opacity: number) => {
      const points = keys.map((k, i) => {
        const angle = angleScale(dimensions[i])! - Math.PI / 2;
        const val = teamData.stats[k];
        return [radiusScale(val) * Math.cos(angle), radiusScale(val) * Math.sin(angle)];
      });

      svg.append('polygon')
        .attr('points', points.map(p => p.join(',')).join(' '))
        .attr('fill', color)
        .attr('fill-opacity', opacity)
        .attr('stroke', color)
        .attr('stroke-width', 2)
        .attr('stroke-opacity', 1);

      // Dots at vertices
      points.forEach(p => {
        svg.append('circle')
          .attr('cx', p[0]).attr('cy', p[1])
          .attr('r', 3)
          .attr('fill', color);
      });
    };

    // Compare team first (behind)
    if (compareTeam) {
      drawTeam(compareTeam, '#FFD700', 0.08);
    }

    // Main team
    drawTeam(team, '#00E599', 0.15);

    // Legend
    if (compareTeam) {
      const legendY = radius + 25;
      [
        { label: team.nameCN, color: '#00E599' },
        { label: compareTeam.nameCN, color: '#FFD700' },
      ].forEach((item, i) => {
        const x = -60 + i * 120;
        svg.append('circle').attr('cx', x).attr('cy', legendY).attr('r', 4).attr('fill', item.color);
        svg.append('text')
          .attr('x', x + 8).attr('y', legendY + 3)
          .text(item.label)
          .attr('fill', '#94A3B8')
          .attr('font-size', 10);
      });
    }

  }, [team, compareTeam, size]);

  return <svg ref={svgRef} />;
}
