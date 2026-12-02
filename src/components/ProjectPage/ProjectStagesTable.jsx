import React from 'react';
import PropTypes from 'prop-types';
import { formatDate, formatLabel } from '../../util/util.js';

function ProjectStagesTable({ stageHistory }) {
  return (
    <div className="project-stages">
      <table className="project-stages-table">
        <thead className="project-stages-table__header">
          <tr>
            <td>Tahapan</td>
            <td>Tanggal Rencana</td>
            <td>Tanggal Realisasi</td>
            <td>Catatan</td>
          </tr>
        </thead>
        <tbody className="project-stages-table__body">
          {(stageHistory || []).map((stage, index) => (
            <tr key={`${stage.phase}-${index}`}>
              <td>{formatLabel(stage.phase)}</td>
              <td>
                {stage.tanggalRencana
                  ? formatDate(stage.tanggalRencana)
                  : '-'}
              </td>
              <td>
                {stage.tanggalRealisasi
                  ? formatDate(stage.tanggalRealisasi)
                  : '-'}
              </td>
              <td>{stage.catatan || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

ProjectStagesTable.propTypes = {
  stageHistory: PropTypes.array.isRequired,
  onEditStage: PropTypes.func
};

export default ProjectStagesTable;
