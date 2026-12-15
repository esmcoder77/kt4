import apartament from "../models/apartament.js";
import fileService from "../services/fileService.js";

class ApartamentController {
  async getAll(req, res) {
    const apartaments = await Apartament.find();

    res.json(apartaments);
  }

  async getOne(req, res) {
    const { id } = req.params;
    const apartament = await Apartament.findById(id);
    res.json(apartament);
  }
  async CreateApartament(req, res) {
    try {
      const {
        title,
        address,
        price, 
        rooms,
        area,
        images,
        userId,
      } = req.body;

      if (!category) {
        return res.status(400).json({ message: "Укажите ID  категории" });
      }
      // создаем массив для путей картинок
      let imagesPath = [];
      if (req.files && req.files.images) {
        const files = Array.isArray(req.files.images)
          ? req.files.images
          : [req.files.images];

        for (const file of files) {
          let checkFile = await fileService.saveFile(file);
          imagesPath.push(checkFile);
        }
      }
      console.log(imagesPath, 33333333333333333333);

      const newApartament = await Apartament.create({
        title,
        address,
        price, 
        rooms,
        area,
        userId,
        images: imagesPath,
        category,
       
      });

      res.status(200).json(newApartament);
    } catch (err) {
      res.status(500).json("Ошибка при добавлении товара: " + err);
    }
  }
}

export default new ApartamentController();
