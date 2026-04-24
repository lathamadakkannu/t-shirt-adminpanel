import React, { useState, useEffect } from "react";
import { FaEdit, FaRegTrashAlt, FaSearch } from "react-icons/fa";
import { IoIosAddCircleOutline } from "react-icons/io";
import { RiSortAlphabetAsc, RiSortAlphabetDesc } from "react-icons/ri";
import Pagination from "../../utils/Pagination";
import FormSModal from "../../utils/Forms/Form1Modal";

const TableContent = ({
  title,
  fetchData,
  createItem,
  updateItem,
  deleteItem,
  defaultItem,
  headers,
  rolesPerPage = 10,
}) => {
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [currentItem, setCurrentItem] = useState(defaultItem);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortAscending, setSortAscending] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);

  const fetchDataWrapper = async () => {
    setLoading(true);
    try {
      const response = await fetchData();
      setData(response.data);
    } catch (error) {
      console.log(`Error fetching ${title}:`, error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDataWrapper();
  }, []);

  const toggleModal = (item = null, edit = false, del = false) => {
    setIsModalOpen(!isModalOpen);
    setIsEdit(edit);
    setIsDelete(del);
    setCurrentItem(item || defaultItem);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(0);
  };

  const handleSortByName = () => setSortAscending(!sortAscending);

  const filteredData = data
    .filter((item) =>
      item.name?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) =>
      sortAscending
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

  const pageCount = Math.ceil(filteredData.length / rolesPerPage);

  const getCurrentPageBlocks = () => {
    const startIndex = currentPage * rolesPerPage;
    const endIndex = startIndex + rolesPerPage;
    return filteredData.slice(startIndex, endIndex);
  };

  const handleFormSubmit = async (data) => {
    setLoading(true);
    try {
      if (isDelete) {
        await deleteItem(currentItem.id);
      } else if (isEdit) {
        await updateItem(currentItem.id, data);
      } else {
        await createItem(data);
      }
      fetchDataWrapper();
      toggleModal();
    } catch (error) {
      console.log(
        `Error ${
          isDelete ? "deleting" : isEdit ? "updating" : "creating"
        } ${title}:`,
        error
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mainpage">
      {loading && "Loading..."}
      {!loading && (
        <div className="mainpage-container box-shadow">
          <div className="container-head p-15">
            <h2>{title} Data</h2>
            <div className="btns">
              <span className="add-btn" onClick={() => toggleModal()}>
                <IoIosAddCircleOutline />
                <p>Add {title}</p>
              </span>
            </div>
          </div>
          <div className="table-filters">
            <div className="search-filter">
              <label htmlFor="searchName">
                <FaSearch />
              </label>
              <input
                type="text"
                id="searchName"
                placeholder={`Search ${title}`}
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
          </div>

          <div className="houseState-content" style={{ overflowX: "auto" }}>
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    {headers.map((header) => (
                      <th
                        key={header.key}
                        onClick={() =>
                          header.sortable && handleSortByName(header.key)
                        }
                        style={{
                          cursor: header.sortable ? "pointer" : "default",
                        }}
                      >
                        {header.label}{" "}
                        {header.sortable &&
                          (sortAscending ? (
                            <RiSortAlphabetAsc />
                          ) : (
                            <RiSortAlphabetDesc />
                          ))}
                      </th>
                    ))}
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {getCurrentPageBlocks().length > 0 ? (
                    getCurrentPageBlocks().map((item) => (
                      <tr key={item.id}>
                        {headers.map((header) => (
                          <td key={`${item.id}-${header.key}`}>
                            {header.render
                              ? header.render(item[header.key], item)
                              : item[header.key]}
                          </td>
                        ))}
                        <td className="text-center">
                          <FaEdit onClick={() => toggleModal(item, true)} />{" "}
                          <FaRegTrashAlt
                            onClick={() => toggleModal(item, false, true)}
                          />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={headers.length} className="text-center">
                        No {title} found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              <Pagination
                currentPage={currentPage}
                pageCount={pageCount}
                setCurrentPage={setCurrentPage}
              />
            </div>
          </div>
        </div>
      )}

      {isModalOpen && (
        <FormSModal
          title={
            isDelete
              ? `Delete ${title}`
              : isEdit
              ? `Edit ${title}`
              : `Add ${title}`
          }
          name={!isDelete ? `${title} Name` : ""}
          defaultValues={currentItem}
          setCurrentItem={setCurrentItem}
          onSubmitHandler={handleFormSubmit}
          onClose={() => toggleModal()}
          isEdit={isEdit}
          isDelete={isDelete}
        />
      )}
    </div>
  );
};

export default TableContent;
