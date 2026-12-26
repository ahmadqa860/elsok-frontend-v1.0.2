import React from "react";
import { Link } from "react-router-dom";
import Form from "../common/form";
import Joi from "joi-browser";
import http from "../../services/httpService";
import config from "../../config.json";
import listingService, {
  LISTING_TYPES,
  PROPERTY_TYPES,
  CURRENCIES,
} from "../../services/listingService";
import ProfileHeader from "../utils/profileHeader";
import ProfileSidebar from "../utils/profileSidebar";
import LoadingPage from "../utils/loadingPage";
import "../../css/add-product.css";

const optionalField = Joi.any().optional();

class ListingForm extends Form {
  state = {
    data: {
      title: "",
      listing_type: "",
      property_type: "",
      price: "",
      currency: "ILS",
      city_id: "",
      neighborhood: "",
      address: "",
      bedrooms: "",
      bathrooms: "",
      area_size: "",
      description: "",
      uploadImages: [],
    },
    imagesArray: [],
    existingImages: [],
    errors: {},
    cities: [],
    loading: false,
    fetching: true,
  };

  async componentDidMount() {
    const { data: cities } = await http.get(`${config.apiUrl}/cities`);
    this.setState({ cities: cities || [], fetching: false });

    const id = this.props.match.params.id;
    if (id) {
      try {
        const listing = await listingService.getMyListing(id);
        const data = { ...this.state.data };
        [
          "title",
          "listing_type",
          "property_type",
          "price",
          "currency",
          "city_id",
          "neighborhood",
          "address",
          "bedrooms",
          "bathrooms",
          "area_size",
          "description",
        ].forEach((field) => {
          if (listing[field] != null) data[field] = listing[field];
        });
        this.setState({
          data,
          existingImages: listing.images || [],
        });
      } catch (error) {
        console.error("Error fetching listing:", error);
      }
    }
  }

  schema = {
    title: Joi.string().required().label("العنوان").error(() => ({
      message: "أدخل عنوان الإعلان",
    })),
    listing_type: Joi.required().label("نوع الإعلان").error(() => ({
      message: "اختر نوع الإعلان",
    })),
    property_type: Joi.required().label("نوع العقار").error(() => ({
      message: "اختر نوع العقار",
    })),
    price: Joi.number().required().label("السعر").error(() => ({
      message: "أدخل السعر",
    })),
    currency: optionalField,
    city_id: optionalField,
    neighborhood: optionalField,
    address: optionalField,
    bedrooms: optionalField,
    bathrooms: optionalField,
    area_size: optionalField,
    description: optionalField,
    uploadImages: optionalField,
  };

  handleSelect = (event) => {
    const { name, value } = event.target;
    const data = { ...this.state.data };
    data[name] = value;
    this.setState({ data });
  };

  handleFileSelected = (event) => {
    const { data } = this.state;
    const selectedFilesArray = Array.from(event.target.files || []);
    const imagesArray = selectedFilesArray.map((file) =>
      URL.createObjectURL(file)
    );
    data.uploadImages = selectedFilesArray;
    this.setState({ data, imagesArray });
  };

  removeNewImage = (index) => {
    const { data, imagesArray } = this.state;
    data.uploadImages = data.uploadImages.filter((_, i) => i !== index);
    this.setState({
      data,
      imagesArray: imagesArray.filter((_, i) => i !== index),
    });
  };

  doSubmit = async () => {
    const { data } = this.state;
    let { loading } = this.state;
    loading = true;
    this.setState({ loading });

    const formData = new FormData();
    const textFields = [
      "title",
      "listing_type",
      "property_type",
      "price",
      "currency",
      "city_id",
      "neighborhood",
      "address",
      "bedrooms",
      "bathrooms",
      "area_size",
      "description",
    ];
    textFields.forEach((field) => {
      if (data[field] !== "" && data[field] != null) {
        formData.append(field, data[field]);
      }
    });
    (data.uploadImages || []).forEach((file) => {
      formData.append("images[]", file);
    });

    try {
      const id = this.props.match.params.id;
      if (id) {
        await listingService.updateListing(id, formData);
      } else {
        await listingService.createListing(formData);
      }
      this.props.history.push("/my-listings");
    } catch (ex) {
      console.error("Error saving listing:", ex);
      alert("خطأ في حفظ الإعلان، تحقق من البيانات وحاول مجدداً");
      loading = false;
      this.setState({ loading });
    }
  };

  renderOptions(options, placeholder) {
    return (
      <React.Fragment>
        <option value="">{placeholder}</option>
        {Object.entries(options).map(([key, label]) => (
          <option key={key} value={key}>
            {label}
          </option>
        ))}
      </React.Fragment>
    );
  }

  renderSelectField(name, label, options, placeholder) {
    const { data, errors } = this.state;
    return (
      <div className="form-group">
        <label>{label}</label>
        <select
          name={name}
          className="custom-select"
          value={data[name]}
          onChange={this.handleSelect}
        >
          {this.renderOptions(options, placeholder)}
        </select>
        {errors[name] && (
          <small className="form-text text-danger">{errors[name]}</small>
        )}
      </div>
    );
  }

  render() {
    const { cities, loading, fetching, imagesArray, existingImages } =
      this.state;
    const { data } = this.state;
    const id = this.props.match.params.id;

    if (fetching) return <LoadingPage />;

    return (
      <React.Fragment>
        <ProfileHeader titleText={id ? "تعديل الإعلان" : "أضف إعلان جديد"} />
        <section className="my-account-area section_padding_100_50">
          <div className="container">
            <div className="row">
              <ProfileSidebar />
              <div className="col-12 col-lg-9">
                <div className="my-account-content mb-50">
                  {!loading && (
                    <form
                      className="Lform elsok-form-card"
                      onSubmit={this.handleSubmit}
                      autoComplete="off"
                      method="POST"
                      encType="multipart/form-data"
                    >
                      {this.renderInput("title", "عنوان الإعلان")}

                      <div className="row">
                        <div className="col-12 col-md-6">
                          {this.renderSelectField(
                            "listing_type",
                            "نوع الإعلان",
                            LISTING_TYPES,
                            "اختر"
                          )}
                        </div>
                        <div className="col-12 col-md-6">
                          {this.renderSelectField(
                            "property_type",
                            "نوع العقار",
                            PROPERTY_TYPES,
                            "اختر"
                          )}
                        </div>
                      </div>

                      <div className="row">
                        <div className="col-12 col-md-6">
                          {this.renderInput("price", "السعر")}
                        </div>
                        <div className="col-12 col-md-6">
                          {this.renderSelectField(
                            "currency",
                            "العملة",
                            CURRENCIES,
                            "اختر"
                          )}
                        </div>
                      </div>

                      <div className="form-group">
                        <label>المدينة</label>
                        <select
                          name="city_id"
                          className="custom-select"
                          value={data.city_id}
                          onChange={this.handleSelect}
                        >
                          <option value="">اختر</option>
                          {cities.map((city) => (
                            <option key={city.id} value={city.id}>
                              {city.arb_name || city.eng_name}
                            </option>
                          ))}
                        </select>
                        {this.state.errors.city_id && (
                          <small className="form-text text-danger">
                            {this.state.errors.city_id}
                          </small>
                        )}
                      </div>

                      <div className="row">
                        <div className="col-12 col-md-6">
                          {this.renderInput("neighborhood", "الحي")}
                        </div>
                        <div className="col-12 col-md-6">
                          {this.renderInput("address", "العنوان")}
                        </div>
                      </div>

                      <div className="row">
                        <div className="col-12 col-md-4">
                          {this.renderInput("bedrooms", "غرف النوم")}
                        </div>
                        <div className="col-12 col-md-4">
                          {this.renderInput("bathrooms", "الحمامات")}
                        </div>
                        <div className="col-12 col-md-4">
                          {this.renderInput("area_size", "المساحة (م²)")}
                        </div>
                      </div>

                      {this.renderTextarea(
                        "description",
                        "وصف العقار"
                      )}

                      <div className="form-group images">
                        <label htmlFor="images">صور العقار</label>
                        <input
                          type="file"
                          name="images"
                          onChange={this.handleFileSelected}
                          multiple
                          accept="image/png,image/jpeg,image/webp,image/jpg"
                        />
                        <div className="images d-flex flex-wrap">
                          {existingImages.map((image, index) => (
                            <div className="image m-1" key={`old-${index}`}>
                              <img
                                src={`${config.storageUrl}/${image.img_src}`}
                                alt=""
                                height="100px"
                                width="130px"
                                style={{ objectFit: "cover" }}
                              />
                            </div>
                          ))}
                          {imagesArray.map((image, index) => (
                            <div className="image m-1" key={`new-${index}`}>
                              <img
                                src={image}
                                alt={image}
                                height="100px"
                                width="130px"
                                style={{ objectFit: "cover" }}
                              />
                              <button
                                type="button"
                                className="btn btn-sm btn-danger"
                                onClick={() => this.removeNewImage(index)}
                              >
                                حذف
                              </button>
                            </div>
                          ))}
                        </div>
                        {id && (
                          <small className="form-text text-muted">
                            الصور الحالية ستبقى، يمكنك إضافة صور جديدة
                          </small>
                        )}
                      </div>

                      {this.renderButton(id ? "حفظ التعديلات" : "نشر الإعلان")}
                      <Link
                        to="/my-listings"
                        className="elsok-btn elsok-btn-ghost mr-2"
                      >
                        إلغاء
                      </Link>
                    </form>
                  )}
                  {loading && <LoadingPage />}
                </div>
              </div>
            </div>
          </div>
        </section>
      </React.Fragment>
    );
  }
}

export default ListingForm;
