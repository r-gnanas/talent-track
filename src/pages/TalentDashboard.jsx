import { useState, useEffect } from "react";
import "../styles/TalentDashboard.css";
import TalentProfile from "./TalentProfile";
import * as XLSX from "xlsx";
import { getAllCandidates, getCandidateById, deleteCandidateById } from "../services/TalentService";

export default function TalentDashboard() {

  const [data, setData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [mode, setMode] = useState("create");
  const [editIndex, setEditIndex] = useState(null);
  const [selectedData, setSelectedData] = useState(null);

  const [selectedRows, setSelectedRows] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* ✅ FIXED DUPLICATE TRACKING */
  const [duplicateKeys, setDuplicateKeys] = useState(new Set());

  /* SORTING */
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "asc"
  });

  /* PAGINATION */
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  /* ✅ FIXED DUPLICATE LOGIC */
  const findDuplicateKeys = (records) => {

    const map = {};
    const duplicates = new Set();

    records.forEach((item) => {

      const key = `${item.candidateName}-${item.emailId}-${item.jrssPrimary}`;

      if (map[key]) {
        duplicates.add(key);
      } else {
        map[key] = true;
      }

    });

    return duplicates;
  };

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        console.log("Fetching candidate records...");
        const records = await getAllCandidates();
        setData(records);
        setDuplicateKeys(findDuplicateKeys(records));
      } catch {
        setError("Failed to load candidates");
      } finally {
        setLoading(false);
      }
    };

    fetchCandidates();
  }, []);

  const refreshData = async () => {
    console.log("Refreshing data...");
    const records = await getAllCandidates();
    setData(records);
    setDuplicateKeys(findDuplicateKeys(records));
  };

  const openCreate = () => {
    setMode("create");
    setSelectedData(null);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    refreshData();
  };

  /* VIEW */
  const viewRecord = async (item, index) => {
    //const record = await getCandidateById(item.emailId);

    setMode("view");
    setSelectedData(item);
    setShowModal(true);
  };

  /* EDIT */
  const editRecord = (item, index) => {
    setMode("edit");
    setEditIndex(index);
    setSelectedData(item);
    setShowModal(true);
  };

  /* DELETE */
  const deleteRecord = async (item) => {
    if (!window.confirm("Delete this record?")) return;

    await deleteCandidateById(item.emailId);
    refreshData();
  };

  /* ROW SELECTION */
  const toggleRow = (index) => {
    if (selectedRows.includes(index)) {
      setSelectedRows(selectedRows.filter(i => i !== index));
    } else {
      setSelectedRows([...selectedRows, index]);
    }
  };

  /* SELECT ALL */
  const toggleSelectAll = (e) => {
    if (e.target.checked) {
      const allIndexes = currentData.map((_, index) => index + indexOfFirstRow);
      setSelectedRows(allIndexes);
    } else {
      setSelectedRows([]);
    }
  };

  /* EXPORT */
  const exportToExcel = () => {

    const rowsToExport =
      selectedRows.length > 0
        ? selectedRows.map(i => data[i])
        : data;

    const exportData = rowsToExport.map((item, index) => ({
      "S.No": index + 1,
      "Captive": item.captive,
      "Candidate Name": item.candidateName,
      "Email": item.emailId,
      "JRSS Primary": item.jrssPrimary,
      "Panelist Name": item.panelistName,
      "Profile Received Date": item.profileReceivedDate,
      "Technical Evaluation Date": item.technicalEvaluationDate,
      "Status": item.status,
      "Location": item.location,
      "Comments": item.comments,
      "Resume": item.resume
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Candidate Records");
    XLSX.writeFile(workbook, "Candidate_Selection_Records.xlsx");
  };

  /* SORT HANDLER */
  const handleSort = (key) => {
    let direction = "asc";

    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }

    setSortConfig({ key, direction });
  };

  /* SEARCH + SORT */
  const filteredData = data?.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(searchText.toLowerCase())
    )
    .sort((a, b) => {
      if (!sortConfig.key) return 0;

      const valA = a[sortConfig.key] || "";
      const valB = b[sortConfig.key] || "";

      if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
      if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;

      return 0;
    });

  /* PAGINATION */
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;

  const currentData = filteredData.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  const goToPage = (page) => setCurrentPage(page);
  const nextPage = () => currentPage < totalPages && setCurrentPage(currentPage + 1);
  const prevPage = () => currentPage > 1 && setCurrentPage(currentPage - 1);

  /* SORT ICON */
  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return "";
    return sortConfig.direction === "asc" ? " ⇧" : " ⇩";
  };

  /* DUPLICATE CHECK */
  const isDuplicate = (item) => {
    const key = `${item.candidateName}-${item.emailId}-${item.jrssPrimary}`;
    return duplicateKeys.has(key);
  };


  return (

    <div className="history-container">

      <h2 className="history-title">Candidate Selection Records</h2>

      <div className="toolbar">

        <input
          type="text"
          placeholder="Search..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="search-box"
        />

        <div className="toolbar-buttons">
          <button className="create-btn" onClick={openCreate}>
            + Create Record
          </button>

          <button className="export-btn" onClick={exportToExcel}>
            Export Excel
          </button>
        </div>

      </div>

      <div className="table-wrapper">

        <table className="history-table">

          <thead>
            <tr>
              <th>
                <input type="checkbox" onChange={toggleSelectAll} />
              </th>

              <th>S.No</th>
              <th onClick={() => handleSort("captive")}>Captive/ Non-Captive{getSortIcon("captive")}</th>
              <th onClick={() => handleSort("candidateName")}>Candidate Name{getSortIcon("candidateName")}</th>
              <th onClick={() => handleSort("emailId")}>Email{getSortIcon("emailId")}</th>
              <th onClick={() => handleSort("jrssPrimary")}>JRSS Primary{getSortIcon("jrssPrimary")}</th>
              <th onClick={() => handleSort("panelistName")}>Panelist Name{getSortIcon("panelistName")}</th>
              <th onClick={() => handleSort("profileReceivedDate")}>Profile Received Date{getSortIcon("profileReceivedDate")}</th>
              <th onClick={() => handleSort("technicalEvaluationDate")}>Technical Evaluation Date{getSortIcon("technicalEvaluationDate")}</th>

              <th onClick={() => handleSort("status")}>Status{getSortIcon("status")}</th>
              <th onClick={() => handleSort("location")}>Location{getSortIcon("location")}</th>
              <th onClick={() => handleSort("comments")}>Comments{getSortIcon("comments")}</th>
              <th onClick={() => handleSort("resume")}>Resume{getSortIcon("resume")}</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {currentData.map((item, index) => (

              <tr
                key={index}
                className={isDuplicate(item) ? "duplicate-row" : ""}
              >

                <td>
                  <input
                    type="checkbox"
                    checked={selectedRows.includes(index + indexOfFirstRow)}
                    onChange={() => toggleRow(index + indexOfFirstRow)}
                  />
                </td>

                <td>{indexOfFirstRow + index + 1}</td>
                <td>{item.captive}</td>

                <td>
                  {item.candidateName}
                  {isDuplicate(item) && (
                    <span className="duplicate-badge">Duplicate</span>
                  )}
                </td>

                <td>{item.emailId}</td>
                <td>{item.jrssPrimary}</td>
                <td>{item.panelistName}</td>
                <td>{item.profileReceivedDate}</td>
                <td>{item.technicalEvaluationDate}</td>


                <td>
                  <span className={
                    item.status === "Selected"
                      ? "badge-selected"
                      : item.status === "Rejected"
                        ? "badge-rejected"
                        : "badge-progress"
                  }>
                    {item.status}
                  </span>
                </td>

                <td>{item.location}</td>
                <td>{item.comments}</td>
                <td>{item.resume}</td>

                <td className="action-buttons">

                  <button className="icon-btn view" onClick={() => viewRecord(item, index + indexOfFirstRow)}><i className="fa fa-eye"></i></button>

                  <button className="icon-btn edit"
                    onClick={() => editRecord(item, index + indexOfFirstRow)}>
                    <i className="fa fa-pen"></i>
                  </button>

                  <button className="icon-btn delete"
                    onClick={() => deleteRecord(item)}>
                    <i className="fa fa-trash"></i>
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <div className="pagination toolbar-bottom">

        <button onClick={prevPage} disabled={currentPage === 1}>
          Previous
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={currentPage === i + 1 ? "active-page" : ""}
            onClick={() => goToPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button onClick={nextPage} disabled={currentPage === totalPages}>
          Next
        </button>

      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">

            <button className="close-btn" onClick={closeModal}>✕</button>

            <TalentProfile
              onSuccess={closeModal}
              mode={mode}
              initialData={selectedData}
              editIndex={editIndex}
            />

          </div>
        </div>
      )}

    </div>
  );
}