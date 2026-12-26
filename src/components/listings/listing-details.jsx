import React, { Component } from "react";
import { Link } from "react-router-dom";
import config from "../../config.json";
import listingService, {
  listingTypeLabel,
  propertyTypeLabel,
  currencyLabel,
} from "../../services/listingService";
import LoadingPage from "../utils/loadingPage";

class ListingDetails extends Component {
  state = {
    listing: null,
    contact: null,
    contactError: false,
    loading: true,
    selectedImage: 0,
  };

  async componentDidMount() {
    await this.fetchListing();
  }

  async componentDidUpdate(prevProps) {
    if (prevProps.match.params.id !== this.props.match.params.id) {
      this.setState({ selectedImage: 0, contact: null });
      await this.fetchListing();
    }
  }

  fetchListing = async () => {
    try {
      const id = this.props.match.params.id;
      const listing = await listingService.getListing(id);
      this.setState({ listing, loading: false });
      this.fetchContact(id);
    } catch (error) {
      console.error("Error fetching listing:", error);
      this.setState({ loading: false });
    }
  };

  fetchContact = async (id) => {
    try {
      const contact = await listingService.getListingContact(id);
      this.setState({ contact });
    } catch (error) {
      this.setState({ contactError: true });
    }
  };

  render() {
    const { listing, contact, contactError, loading, selectedImage } =
      this.state;

    if (loading) return <LoadingPage />;
    if (!listing)
      return (
        <div className="elsok-empty section_padding_100_70">
          <i className="icofont-buildings"></i>
          <h5>الإعلان غير موجود</h5>
          <Link to="/listings" className="elsok-btn elsok-btn-primary">
            العودة إلى العقارات
          </Link>
        </div>
      );

    const images = listing.images || [];
    const mainImage = images[selectedImage] || images[0];
    const cityName = listing.city
      ? listing.city.arb_name || listing.city.eng_name
      : "";

    const specs = [
      { name: "نوع الإعلان", value: listingTypeLabel(listing.listing_type) },
      { name: "نوع العقار", value: propertyTypeLabel(listing.property_type) },
      { name: "المدينة", value: cityName },
      { name: "الحي", value: listing.neighborhood },
      { name: "العنوان", value: listing.address },
      { name: "غرف النوم", value: listing.bedrooms },
      { name: "الحمامات", value: listing.bathrooms },
      { name: "المساحة (م²)", value: listing.area_size },
    ].filter((s) => s.value != null && s.value !== "");

    return (
      <section className="section_padding_100_70">
        <div className="container">
          <div className="row">
            <div className="col-12 col-lg-8">
              <div className="elsok-gallery-main mb-4">
                {mainImage ? (
                  <img
                    src={`${config.storageUrl}/${mainImage.img_src}`}
                    alt={listing.title}
                  />
                ) : (
                  <div
                    style={{
                      height: "320px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#94a3b8",
                    }}
                  >
                    <i className="icofont-buildings" style={{ fontSize: 48 }}></i>
                  </div>
                )}
              </div>

              {images.length > 1 && (
                <div className="row mb-4">
                  {images.map((img, index) => (
                    <div className="col-3 col-md-2 mb-3" key={index}>
                      <div
                        className={`elsok-gallery-thumb ${
                          index === selectedImage ? "active" : ""
                        }`}
                        onClick={() => this.setState({ selectedImage: index })}
                      >
                        <img
                          src={`${config.storageUrl}/${img.img_src}`}
                          alt=""
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="elsok-price-box mb-4">
                <div className="label">السعر</div>
                <div className="price">
                  {listing.price != null
                    ? `${Number(listing.price).toLocaleString()} ${currencyLabel(
                        listing.currency
                      )}`
                    : "السعر عند الطلب"}
                </div>
              </div>

              <h3 className="mb-3">{listing.title}</h3>

              {specs.length > 0 && (
                <div className="elsok-specs mb-4">
                  {specs.map((spec, index) => (
                    <div className="elsok-spec" key={index}>
                      <div className="value">{spec.value}</div>
                      <div className="name">{spec.name}</div>
                    </div>
                  ))}
                </div>
              )}

              {listing.description && (
                <div className="elsok-form-card mb-4">
                  <h5 className="mb-3">الوصف</h5>
                  <p style={{ whiteSpace: "pre-wrap", marginBottom: 0 }}>
                    {listing.description}
                  </p>
                </div>
              )}
            </div>

            <div className="col-12 col-lg-4">
              <div className="elsok-contact-card">
                <h5>التواصل مع المعلن</h5>
                {contact ? (
                  <React.Fragment>
                    <div className="elsok-contact-row">
                      <i className="icofont-user-alt-3"></i>
                      <div>
                        <div style={{ fontWeight: 700 }}>{contact.name}</div>
                        <small className="text-muted">الاسم</small>
                      </div>
                    </div>
                    <div className="elsok-contact-row">
                      <i className="icofont-ui-call"></i>
                      <div>
                        <div style={{ fontWeight: 700 }} dir="ltr">
                          {contact.mobile}
                        </div>
                        <small className="text-muted">الجوال</small>
                      </div>
                    </div>
                    {contact.city && (
                      <div className="elsok-contact-row">
                        <i className="icofont-location-pin"></i>
                        <div>
                          <div style={{ fontWeight: 700 }}>{contact.city}</div>
                          <small className="text-muted">المدينة</small>
                        </div>
                      </div>
                    )}
                  </React.Fragment>
                ) : contactError ? (
                  <p className="text-muted mb-0">
                    بيانات التواصل غير متوفرة حالياً.
                  </p>
                ) : (
                  <p className="text-muted mb-0">جارٍ تحميل بيانات التواصل...</p>
                )}
                <Link
                  to="/listings"
                  className="elsok-btn elsok-btn-primary btn-block mt-4"
                >
                  <i className="icofont-arrow-right"></i> العودة إلى العقارات
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
}

export default ListingDetails;
