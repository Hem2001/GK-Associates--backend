const {
  createClient,
} = require("@supabase/supabase-js");

require("dotenv").config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// ===============================
// DOCUMENT UPLOAD
// ===============================

const uploadDocument = async (req, res) => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({
        success: false,
        message: "No file selected",
      });
    }

    console.log("File received:");
    console.log({
      name: file.originalname,
      type: file.mimetype,
      size: file.size,
    });

    const fileName =
      Date.now() + "-" + file.originalname;

    const { data, error } =
      await supabase.storage
        .from("documents")
        .upload(
          fileName,
          file.buffer,
          {
            contentType: file.mimetype,
            upsert: false,
          }
        );

    if (error) {
      console.log("SUPABASE UPLOAD ERROR:");
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "File upload failed",
        error: error.message,
      });
    }

    console.log("File uploaded:");
    console.log(data);

    return res.status(200).json({
      success: true,
      message: "File uploaded successfully",
      fileName: fileName,
      path: data.path,
    });

  } catch (error) {
    console.log("UPLOAD ERROR:");
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "File upload failed",
      error: error.message,
    });
  }
};

// ===============================
// QUERY SUBMISSION
// ===============================

const saveQuery = async (req, res) => {
  try {
    console.log("QUERY RECEIVED:");
    console.log(req.body);

    const {
      name,
      mobile,
      query,
      service,
    } = req.body;

    if (!name || !mobile || !query) {
      return res.status(400).json({
        success: false,
        message:
          "Name, mobile number and query are required",
      });
    }

    const { data, error } =
      await supabase
        .from("queries")
        .insert([
          {
            name,
            mobile,
            query,
            service,
          },
        ])
        .select();

    console.log("QUERY SAVED:");
    console.log(data);

    console.log("QUERY ERROR:");
    console.log(error);

    if (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to save query",
        error: error.message,
      });
    }

    return res.status(200).json({
      success: true,
      message:
        "Query submitted successfully",
      data: data[0],
    });

  } catch (error) {
    console.log("QUERY SERVER ERROR:");
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit query",
      error: error.message,
    });
  }
};

module.exports = {
  uploadDocument,
  saveQuery,
};