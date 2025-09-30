import { useState } from 'react';
import FilterPanel, { TimeFilter, MetricFilter } from '../FilterPanel';

export default function FilterPanelExample() {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('7d');
  const [metricFilter, setMetricFilter] = useState<MetricFilter>('download');

  return (
    <div className="max-w-sm">
      <FilterPanel
        timeFilter={timeFilter}
        onTimeFilterChange={(filter) => {
          setTimeFilter(filter);
          console.log('Time filter changed:', filter);
        }}
        metricFilter={metricFilter}
        onMetricFilterChange={(filter) => {
          setMetricFilter(filter);
          console.log('Metric filter changed:', filter);
        }}
      />
    </div>
  );
}
