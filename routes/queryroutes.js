const express = require("express");
const { createClient } = require("@supabase/supabase-js");

const router = express.Router();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

router.post("/query", async (req, res) => {
  try {
    const { name, mobile, query, service } = req.body;

    console.log("QUERY RECEIVED:");
    console.log({
      name,
      mobile,
      query,
      service,
    });

    if (!name || !mobile || !query) {
      return res.status(400).json({
        message: "Name, mobile number and query are required",
      });
    }

    const { data, error } = await supabase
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

    if (error) {
      console.log("QUERY ERROR:");
      console.log(error);

      return res.status(500).json({
        message: "Failed to save query",
        error: error.message,
      });
    }

    console.log("QUERY SAVED:");
    console.log(data);

    return res.status(200).json({
      message: "Query submitted successfully",
    });
  } catch (error) {
    console.log("QUERY SERVER ERROR:");
    console.log(error);

    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

module.exports = router;