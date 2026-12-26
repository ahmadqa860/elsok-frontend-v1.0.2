import React, { Component } from "react";
import { Link } from "react-router-dom";
import config from "../../config.json";
import listingService, {
  listingTypeLabel,
  propertyTypeLabel,
  currencyLabel,
} from "../../services/listingService";
import ProfileHeader from "../utils/profileHeader";
import ProfileSidebar from "../utils/profileSidebar";
import LoadingPage from "../utils/loadingPage";

class MyListings extends Component {
  state = {
    listings: [],
    loading: true,
  };

  async componentDidMount() {
    await this.fetchListings();
  }

  fetchListings = async () => {
    try {
      const listings = await listingService.getMyListings();
      this.setState({ listings: listings || [], loading: false });
    } catch (error) {
      console.error("Error fetching my listings:", error);
      this.setState({ loading: false });
    }
  };

  handleDelete = async (id) => {
    if (!window.confirm("هل أنت متأكد من حذف هذا الإعلان؟")) return;
    try {
      await listingService.deleteListing(id);
      this.fetchListings();
    } catch (error) {
      alert("حدث خطأ أثناء حذف الإعلان");
    }
  };

  renderEmpty() {
    return (
      <div className="elsok-empty">
        <i className="icofont-buildings"></i>
        <h5>لا توجد إعلانات بعد</h5>
        <p className="text-muted">أضف إعلانك الأول وابدأ بالبيع أو التأجير</p>
        <Link to="/my-listings/new" className="elsok-btn elsok-btn-primary">
          <i className="icofont-plus-circle"></i> أضف إعلان جديد
        </Link>
      </div>
    );
  }

  render() {
    const { listings, loading } = this.state;

    return (
      <React.Fragment>
        <ProfileHeader titleText="إعلاناتي" />
        <section className="my-account-area section_padding_100_50">
          <div className="container">
            <div className="row">
              <ProfileSidebar />
              <div className="col-12 col-lg-9">
                <div className="mb-50">
                  <div className="elsok-toolbar">
                    <h4>إعلاناتي</h4>
                    <Link to="/my-listings/new" className="elsok-btn elsok-btn-primary">
                      <i className="icofont-plus-circle"></i> أضف إعلان جديد
                    </Link>
                  </div>

                  {loading && <LoadingPage />}

                  {!loading && listings.length === 0 && this.renderEmpty()}

                  {!loading &&
                    listings.map((listing) => {
                      const image =
                        listing.images && listing.images.length > 0
                          ? listing.images[0].img_src
                          : null;
                      const cityName = listing.city
                        ? listing.city.arb_name || listing.city.eng_name
                        : "";
                      return (
                        <div className="elsok-admin-item" key={listing.id}>
                          {image ? (
                            <img src={`${config.storageUrl}/${image}`} alt="" />
                          ) : (
                            <div
                              style={{
                                width: 130,
                                height: 95,
                                borderRadius: 10,
                                background: "#e2e8f0",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#94a3b8",
                                flexShrink: 0,
                              }}
                            >
                              <i className="icofont-buildings"></i>
                            </div>
                          )}
                          <div className="flex-grow-1">
                            <h6 className="mb-1">{listing.title}</h6>
                            <p className="mb-1 text-muted" style={{ fontSize: 13 }}>
                              {listingTypeLabel(listing.listing_type)} -{" "}
                              {propertyTypeLabel(listing.property_type)}
                              {cityName ? ` - ${cityName}` : ""}
                            </p>
                            <p className="mb-1">
                              <strong style={{ color: "#2563eb" }}>
                                {listing.price != null
                                  ? `${Number(listing.price).toLocaleString()} ${currencyLabel(
                                      listing.currency
                                    )}`
                                  : "السعر عند الطلب"}
                              </strong>
                            </p>
                          </div>
                          <div>
                            <Link
                              to={`/my-listings/${listing.id}/edit`}
                              className="elsok-btn elsok-btn-ghost btn-sm mb-2"
                              style={{ display: "flex" }}
                            >
                              <i className="icofont-edit"></i> تعديل
                            </Link>
                            <button
                              className="elsok-btn elsok-btn-ghost btn-sm"
                              style={{
                                display: "flex",
                                color: "#dc2626",
                                borderColor: "#fecaca",
                              }}
                              onClick={() => this.handleDelete(listing.id)}
                            >
                              <i className="icofont-trash"></i> حذف
                            </button>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </React.Fragment>
    );
  }
}

export default MyListings;
