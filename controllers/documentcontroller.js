const { createClient } = require("@supabase/supabase-js");

require("dotenv").config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

const getDocuments = async (req, res) => {
  try {
    const { data, error } = await supabase.storage
      .from("documents")
      .list();

    if (error) {
      return res.status(500).json(error);
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = {
  getDocuments,
};