/* SWR · catalog + store (demo: everything is saved in this browser)
   To add real photos: put them in assets/img/p/ and list them in a colour's imgs (or upload them in the admin).
   Prices below are demo prices: the owner sets the real ones in the admin. */
(function () {
  const TOPS = ['S', 'M', 'L', 'XL', 'XXL'];
  const BOTTOMS = ['28', '30', '31', '32', '33', '34', '36', '38'];
  const SHOES = ['40', '41', '42', '43', '44', '45'];
  const CATS = [
    { id: 'jackets', name: 'Jackets', ar: 'جاكيتات', cover: 'assets/img/jacket.jpg' },
    { id: 'knit', name: 'Knitwear', ar: 'تريكو', cover: 'assets/img/wall.jpg' },
    { id: 'hoodies', name: 'Hoodies', ar: 'هوديز', cover: 'assets/img/rail.jpg' },
    { id: 'tops', name: 'Tees', ar: 'تيشيرتات' },
    { id: 'sets', name: 'Sets', ar: 'أطقم' },
    { id: 'pants', name: 'Pants', ar: 'بناطيل' },
    { id: 'jeans', name: 'Jeans', ar: 'جينز', cover: 'assets/img/denim.jpg' },
    { id: 'shoes', name: 'Sneakers', ar: 'سنيكرز', cover: 'assets/img/shoes.jpg' }
  ];
  const c = (name, ar, hex) => ({ name, ar, hex, imgs: [] });
  const BASE = [
    { id: 'cord-puffer', name: 'Corduroy Puffer Jacket', ar: 'جاكيت منفوخ كوردروي', cat: 'jackets', art: 'puffer', price: 65, tag: 'new', sizeType: 'tops',
      desc: 'Padded puffer with a corduroy finish and a high collar. Warm, light and boxy.', desc_ar: 'جاكيت منفوخ بلمسة كوردروي وياقة عالية. دافي، خفيف وواسع شوي.',
      details: ['Corduroy outer', 'Padded and quilted', 'High zip collar', 'Two side pockets'], details_ar: ['قماش كوردروي', 'محشي ومقطّع', 'ياقة عالية بسحّاب', 'جيبتين عالجنب'],
      colors: [c('Cream', 'كريمي', '#E9E1D1'), c('Black', 'أسود', '#1E1E1E')] },
    { id: 'zip-jacket', name: 'Textured Zip Jacket', ar: 'جاكيت سحّاب', cat: 'jackets', art: 'jacket', price: 55, sizeType: 'tops',
      desc: 'Clean zip jacket in a textured fabric. Easy over a tee or a knit.', desc_ar: 'جاكيت سحّاب بقماش محبّب. بيمشي فوق تيشيرت أو كنزة.',
      details: ['Textured fabric', 'Full zip', 'Stand collar', 'Regular fit'], details_ar: ['قماش محبّب', 'سحّاب كامل', 'ياقة واقفة', 'قصّة عادية'],
      colors: [c('Stone', 'حجري', '#BFB3A0'), c('Charcoal', 'فحمي', '#343434')] },
    { id: 'suede-overshirt', name: 'Suede Overshirt', ar: 'قميص جاكيت شمواه', cat: 'jackets', art: 'jacket', price: 50, sizeType: 'tops',
      desc: 'Soft suede-feel overshirt with a shirt collar. Wear it open or closed.', desc_ar: 'قميص جاكيت ناعم متل الشمواه بياقة قميص. بيتلبس مفتوح أو مسكّر.',
      details: ['Suede-feel fabric', 'Shirt collar', 'Button front', 'Chest pockets'], details_ar: ['قماش ملمسه شمواه', 'ياقة قميص', 'أزرار', 'جيبة عالصدر'],
      colors: [c('Brown', 'بنّي', '#6B4632'), c('Black', 'أسود', '#222222')] },
    { id: 'knit-polo', name: 'Ribbed Knit Polo', ar: 'بولو تريكو مضلّع', cat: 'knit', art: 'polo', price: 30, tag: 'new', sizeType: 'tops',
      desc: 'Ribbed knit polo with a short placket. Smart enough for night, easy enough for day.', desc_ar: 'بولو تريكو مضلّع بأزرار قصيرة. أنيق للسهرة ومريح للنهار.',
      details: ['Ribbed knit', 'Polo collar', 'Short button placket', 'Regular fit'], details_ar: ['تريكو مضلّع', 'ياقة بولو', 'أزرار قصيرة', 'قصّة عادية'],
      colors: [c('Beige', 'بيج', '#E3D6BD'), c('Black', 'أسود', '#222222'), c('Brown', 'بنّي', '#6E5240')] },
    { id: 'waffle-sweater', name: 'Waffle Knit Sweater', ar: 'كنزة تريكو وافل', cat: 'knit', art: 'knit', price: 32, sizeType: 'tops',
      desc: 'Heavy waffle-knit sweater with a crew neck.', desc_ar: 'كنزة تريكو وافل تقيلة برقبة مدوّرة.',
      details: ['Waffle knit', 'Crew neck', 'Ribbed cuffs and hem'], details_ar: ['تريكو وافل', 'رقبة مدوّرة', 'أطراف مضلّعة'],
      colors: [c('Burgundy', 'خمري', '#6A2A37'), c('Cream', 'كريمي', '#DDD2BD'), c('Charcoal', 'فحمي', '#2E2E2E')] },
    { id: 'paisley-hoodie', name: 'Paisley Hoodie', ar: 'هودي بيزلي', cat: 'hoodies', art: 'hoodie', price: 38, tag: 'new', sizeType: 'tops',
      desc: 'Heavy hoodie with a paisley print and a kangaroo pocket.', desc_ar: 'هودي تقيل بنقشة بيزلي وجيبة قدّام.',
      details: ['Heavy fleece', 'Paisley print', 'Kangaroo pocket', 'Relaxed fit'], details_ar: ['قماش تقيل', 'نقشة بيزلي', 'جيبة قدّام', 'قصّة مريحة'],
      colors: [c('Teal', 'زيتي', '#2F4B4F'), c('Black', 'أسود', '#1D1D1D')] },
    { id: 'heavy-hoodie', name: 'Heavyweight Hoodie', ar: 'هودي تقيل', cat: 'hoodies', art: 'hoodie', price: 35, sizeType: 'tops',
      desc: 'Plain heavyweight hoodie. The one you wear every day.', desc_ar: 'هودي سادة تقيل. يلّي بتلبسه كل يوم.',
      details: ['Heavyweight cotton', 'Brushed inside', 'Drawcord hood'], details_ar: ['قطن تقيل', 'ناعم من جوّا', 'كبّوت بشريطة'],
      colors: [c('Grey', 'رمادي', '#8E8E8C'), c('Cream', 'كريمي', '#E8E2D6'), c('Black', 'أسود', '#1D1D1D')] },
    { id: 'heavy-tee', name: 'Heavyweight Tee', ar: 'تيشيرت تقيل', cat: 'tops', art: 'tee', price: 15, sizeType: 'tops',
      desc: 'Thick cotton tee with a boxy cut.', desc_ar: 'تيشيرت قطن سميك بقصّة عريضة.',
      details: ['Heavy cotton', 'Boxy fit', 'Ribbed neck'], details_ar: ['قطن سميك', 'قصّة عريضة', 'رقبة مضلّعة'],
      colors: [c('White', 'أبيض', '#F4F2EE'), c('Black', 'أسود', '#1E1E1E'), c('Taupe', 'رمادي بنّي', '#7A7368')] },
    { id: 'wash-set', name: 'Washed Tracksuit Set', ar: 'طقم رياضي مغسول', cat: 'sets', art: 'set', price: 60, tag: 'new', sizeType: 'tops',
      desc: 'Washed zip top and matching pants. One set, a full look.', desc_ar: 'جاكيت سحّاب مغسول وبنطلون عالطقم. طقم واحد ولوك كامل.',
      details: ['Washed cotton', 'Zip top + pants', 'Elastic waist'], details_ar: ['قطن مغسول', 'جاكيت + بنطلون', 'خصر مطّاط'],
      colors: [c('Burgundy', 'خمري', '#6C2C42'), c('Slate', 'رمادي غامق', '#3F4C5C')] },
    { id: 'wide-jeans', name: 'Wide-Leg Washed Jeans', ar: 'جينز واسع مغسول', cat: 'jeans', art: 'jeans', price: 35, sizeType: 'bottoms',
      desc: 'Wide-leg jeans in a washed denim. Sits on the shoe.', desc_ar: 'جينز واسع بغسلة مميّزة. بيقعد عالصبّاط.',
      details: ['Washed denim', 'Wide leg', 'Five pockets'], details_ar: ['جينز مغسول', 'رجل واسعة', 'خمس جيوب'],
      colors: [c('Light wash', 'فاتح', '#B4C1CB'), c('Mid wash', 'وسط', '#6F86A0'), c('Brown wash', 'بنّي', '#7B6A4E')] },
    { id: 'pleat-trousers', name: 'Pleated Wide Trousers', ar: 'بنطلون واسع بكسرات', cat: 'pants', art: 'pants', price: 35, sizeType: 'bottoms',
      desc: 'Wide trousers with front pleats. Dress them up or down.', desc_ar: 'بنطلون واسع بكسرات قدّام. بيمشي رسمي أو كاجوال.',
      details: ['Front pleats', 'Wide straight leg', 'Side pockets'], details_ar: ['كسرات قدّام', 'رجل واسعة مستقيمة', 'جيوب عالجنب'],
      colors: [c('Black', 'أسود', '#1E1E1E'), c('Brown', 'بنّي', '#5A4636')] },
    { id: 'cargo', name: 'Relaxed Cargo Pants', ar: 'بنطلون كارغو', cat: 'pants', art: 'cargo', price: 32, sizeType: 'bottoms',
      desc: 'Relaxed cargo pants with big side pockets.', desc_ar: 'بنطلون كارغو مريح بجيوب كبار عالجنب.',
      details: ['Relaxed fit', 'Side cargo pockets', 'Adjustable hem'], details_ar: ['قصّة مريحة', 'جيوب كارغو', 'أطراف بتتشدّ'],
      colors: [c('Sand', 'رملي', '#D3CAB8'), c('Olive', 'زيتي', '#4A5040')] },
    { id: 'runner', name: 'Performance Runner', ar: 'سنيكرز ركض', cat: 'shoes', art: 'shoe', price: 70, tag: 'new', sizeType: 'shoes',
      desc: 'Light running sneaker with a cushioned sole.', desc_ar: 'سنيكرز خفيف بنعل مريح.',
      details: ['Mesh upper', 'Cushioned sole', 'True to size'], details_ar: ['وجه شبك', 'نعل مريح', 'قياسه مظبوط'],
      colors: [c('Navy', 'كحلي', '#26304A'), c('White', 'أبيض', '#ECECEA')] },
    { id: 'court', name: 'Leather Court Sneaker', ar: 'سنيكرز جلد', cat: 'shoes', art: 'shoe', price: 60, sizeType: 'shoes',
      desc: 'Clean low-top in smooth leather. Goes with everything.', desc_ar: 'سنيكرز واطي جلد ناعم. بيمشي مع كل شي.',
      details: ['Smooth leather', 'Low top', 'Rubber sole'], details_ar: ['جلد ناعم', 'واطي', 'نعل كاوتشوك'],
      colors: [c('White', 'أبيض', '#F2F1EC'), c('Black', 'أسود', '#1E1E1E')] }
  ];
  const SIZES = { tops: TOPS, bottoms: BOTTOMS, shoes: SHOES };
  BASE.forEach(p => { p.sizes = SIZES[p.sizeType].slice(); p.soldOut = []; p.hidden = false; });

  const DEFAULT_SETTINGS = { wa: '96176635359', phone: '76 635 359', fees: { beirut: 3, outside: 5 }, freeOver: 100,
    announce: 'Delivery all over Lebanon · Pay cash when it arrives', announce_ar: 'توصيل لكل لبنان · الدفع كاش عند الاستلام' };
  const K = { prod: 'swr-products', set: 'swr-settings', cart: 'swr-cart', orders: 'swr-orders' };
  const read = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { throw e; } };
  const clone = o => JSON.parse(JSON.stringify(o));

  window.SWR = {
    CATS, SIZES,
    base: () => clone(BASE),
    products() { return read(K.prod, null) || clone(BASE); },
    visible() { return this.products().filter(p => !p.hidden); },
    get(id) { return this.products().find(p => p.id === id); },
    saveProducts(list) { write(K.prod, list); },
    resetProducts() { localStorage.removeItem(K.prod); },
    settings() { return Object.assign(clone(DEFAULT_SETTINGS), read(K.set, {})); },
    saveSettings(s) { write(K.set, s); },
    cart() { return read(K.cart, []); },
    saveCart(cart) { try { write(K.cart, cart); } catch (e) {} document.dispatchEvent(new CustomEvent('cart')); },
    add(item) {
      const cart = this.cart(), same = cart.find(x => x.id === item.id && x.color === item.color && x.size === item.size);
      if (same) same.qty = Math.min(10, same.qty + item.qty); else cart.push(item);
      this.saveCart(cart);
    },
    count() { return this.cart().reduce((a, x) => a + x.qty, 0); },
    lines() {
      const all = this.products();
      return this.cart().map(x => { const p = all.find(q => q.id === x.id); if (!p) return null;
        const col = p.colors.find(k => k.name === x.color) || p.colors[0];
        return Object.assign({}, x, { p, col, price: p.price }); }).filter(Boolean);
    },
    subtotal() { return this.lines().reduce((a, x) => a + x.price * x.qty, 0); },
    orders() { return read(K.orders, []); },
    saveOrders(o) { try { write(K.orders, o); } catch (e) {} },
    placeOrder(o) { const all = this.orders(); all.unshift(o); this.saveOrders(all); this.saveCart([]); return o; },
    money: n => '$' + (Math.round(n * 100) / 100).toFixed(n % 1 ? 2 : 0)
  };
})();
