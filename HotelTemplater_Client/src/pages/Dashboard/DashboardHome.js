import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { API_URL } from '../../config';
import { FaDollarSign, FaCalendarCheck } from 'react-icons/fa';

const HomeContainer = styled.div`
  padding: 0 4px;
  @media (max-width: 768px) { padding: 0; }
`;

const WelcomeTitle = styled.h1`
  color: #2c3e50;
  margin: 0 0 1.5rem 0;
  font-size: 1.75rem;
  @media (max-width: 768px) { font-size: 1.35rem; margin-bottom: 1rem; }
`;

const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
  @media (max-width: 768px) { grid-template-columns: 1fr; gap: 0.75rem; margin-bottom: 1.5rem; }
`;

const SummaryCard = styled.div`
  background: white;
  border-radius: 8px;
  padding: 1.25rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  border-left: 4px solid ${p => p.color || '#3498db'};
`;

const SummaryLabel = styled.div`
  font-size: 0.85rem;
  color: #6c757d;
  margin-bottom: 0.35rem;
`;

const SummaryValue = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #2c3e50;
`;

const ChartSection = styled.section`
  background: white;
  border-radius: 8px;
  padding: 1.25rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  margin-bottom: 1.5rem;
  @media (max-width: 768px) { padding: 1rem; margin-bottom: 1rem; }
`;

const ChartTitle = styled.h3`
  margin: 0 0 0.35rem 0;
  font-size: 1.1rem;
  color: #2c3e50;
`;

const ChartLegend = styled.p`
  margin: 0 0 0.75rem 0;
  font-size: 0.85rem;
  color: #6c757d;
  line-height: 1.4;
`;

const ChartYAxis = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 180px;
  padding: 0 8px 0 0;
  font-size: 0.7rem;
  color: #6c757d;
  text-align: right;
  flex-shrink: 0;
  @media (max-width: 768px) { height: 160px; }
`;

const ChartBarsWrap = styled.div`
  display: flex;
  align-items: stretch;
  flex: 1;
  min-width: 0;
  height: 180px;
  @media (max-width: 768px) { height: 160px; }
`;

const ChartBars = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 6px;
  height: 100%;
  flex: 1;
  min-width: 0;
  padding: 0 4px;

  @media (max-width: 768px) {
    gap: 4px;
  }
`;

const BarWrap = styled.div`
  flex: 1;
  height: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
`;

const Bar = styled.div`
  width: 100%;
  max-width: 32px;
  height: ${p => Math.max(4, Math.min(100, p.percent))}%;
  min-height: 4px;
  background: linear-gradient(180deg, #3498db 0%, #2980b9 100%);
  border-radius: 4px 4px 0 0;
  transition: height 0.3s ease;
`;

const BarLabel = styled.span`
  font-size: 0.7rem;
  color: #6c757d;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
`;

const LoadingMsg = styled.p`
  color: #6c757d;
  padding: 2rem;
  margin: 0;
`;

const ErrorMsg = styled.p`
  color: #e74c3c;
  padding: 1rem;
  margin: 0;
`;

const DashboardHome = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      setLoading(false);
      setError('Not authenticated');
      return;
    }
    axios
      .get(`${API_URL}/bookings/stats`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        setStats(res.data);
        setError(null);
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Failed to load stats');
        setStats(null);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingMsg>Loading dashboard...</LoadingMsg>;
  if (error) return <ErrorMsg>{error}</ErrorMsg>;
  if (!stats) return <LoadingMsg>No stats available.</LoadingMsg>;

  const byDay = (stats.byDay || []).slice(-14);
  const byMonth = (stats.byMonth || []).slice(-6);
  const maxDay = Math.max(1, ...byDay.map(d => d.count));
  const maxRevenue = Math.max(1, ...byMonth.map(m => m.revenue));

  const formatDayLabel = (dateStr) => {
    if (!dateStr) return '';
    const [y, m, d] = dateStr.split('-').map(Number);
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return `${months[(m || 1) - 1]} ${d || ''}`;
  };

  return (
    <HomeContainer>
      <WelcomeTitle>Welcome to the Dashboard!</WelcomeTitle>

      <SummaryGrid>
        <SummaryCard color="#27ae60">
          <SummaryLabel><FaDollarSign /> Total Revenue (paid)</SummaryLabel>
          <SummaryValue>${Number(stats.totalRevenue || 0).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</SummaryValue>
        </SummaryCard>
        <SummaryCard color="#3498db">
          <SummaryLabel><FaCalendarCheck /> Total Bookings</SummaryLabel>
          <SummaryValue>{stats.totalBookings ?? 0}</SummaryValue>
        </SummaryCard>
        <SummaryCard color="#9b59b6">
          <SummaryLabel>Paid bookings</SummaryLabel>
          <SummaryValue>{stats.paidBookingsCount ?? 0}</SummaryValue>
        </SummaryCard>
      </SummaryGrid>

      <ChartSection>
        <ChartTitle>Bookings by day (last 14 days)</ChartTitle>
        <ChartLegend>Each bar shows the number of check-ins on that day. Labels below bars are the date (e.g. Mar 14 = March 14). Vertical scale: 0 to {maxDay} booking{maxDay !== 1 ? 's' : ''}. Hover over a bar to see exact count and revenue.</ChartLegend>
        {byDay.length === 0 ? (
          <LoadingMsg>No booking data for this period.</LoadingMsg>
        ) : (
          <ChartBarsWrap>
            <ChartYAxis>
              <span>{maxDay}</span>
              <span>{Math.floor(maxDay / 2)}</span>
              <span>0</span>
            </ChartYAxis>
            <ChartBars>
              {byDay.map((d) => (
                <BarWrap key={d.date}>
                  <Bar percent={(d.count / maxDay) * 100} title={`${d.date}: ${d.count} booking(s), $${d.revenue}`} />
                  <BarLabel>{formatDayLabel(d.date)}</BarLabel>
                </BarWrap>
              ))}
            </ChartBars>
          </ChartBarsWrap>
        )}
      </ChartSection>

      <ChartSection>
        <ChartTitle>Revenue by month (last 6 months)</ChartTitle>
        <ChartLegend>Each bar shows total revenue (in $) from bookings with check-in in that month. Vertical scale: $0 to ${maxRevenue.toLocaleString()}. Hover over a bar to see exact amount and number of bookings.</ChartLegend>
        {byMonth.length === 0 ? (
          <LoadingMsg>No revenue data for this period.</LoadingMsg>
        ) : (
          <ChartBarsWrap>
            <ChartYAxis>
              <span>${maxRevenue.toLocaleString()}</span>
              <span>${Math.floor(maxRevenue / 2).toLocaleString()}</span>
              <span>$0</span>
            </ChartYAxis>
            <ChartBars>
              {byMonth.map((m) => (
                <BarWrap key={m.label}>
                  <Bar percent={(m.revenue / maxRevenue) * 100} title={`${m.label}: $${m.revenue}, ${m.count} booking(s)`} />
                  <BarLabel>{m.label}</BarLabel>
                </BarWrap>
              ))}
            </ChartBars>
          </ChartBarsWrap>
        )}
      </ChartSection>
    </HomeContainer>
  );
};

export default DashboardHome;
