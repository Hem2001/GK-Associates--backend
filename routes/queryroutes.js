const express = require("express");

const router = express.Router();

const {
  createClient,
} = require("@supabase/supabase-js");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

router.post(
  "/query",
  async (req, res) => {
    try {
      const {
        name,
        mobile,
        query,
        service,
      } = req.body;

      const { error } =
        await supabase
          .from("queries")
          .insert([
            {
              name,
              mobile,
              query,
              service,
            },
          ]);

      if (error) {
        return res
          .status(500)
          .json(error);
      }

      res.json({
        message:
          "Query submitted successfully",
      });
    } catch (error) {
      res.status(500).json({
        error: error.message,
      });
    }
  }
);

module.exports = router;