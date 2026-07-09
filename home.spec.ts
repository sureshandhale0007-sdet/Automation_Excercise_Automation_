import { test, expect } from '../../src/fixtures/test-fixture';


test.describe('Home Page @regression ', () => {
    test('Home-01: Home page load and Headline is visible @smoke', async ({ home }) => {
        await home.open('./');
        await home.assertLoaded();
        await expect(home.sliderHeadline).toBeVisible();
    });

    test ('Home-02 : Featured product grid', async ({ home }) => {
        await home.open('./');
        expect(await home.featuredProducts.count()).toBeGreaterThan(0);
    });

    test ('Home-03 : Category sidebar is visible', async ({ home }) => {
        await home.open('./');
        await expect(home.sidebar.panel).toBeVisible();
    });

    test ('Home-04 : Brands sidebar is visible', async ({ home }) => {
        await home.open('./');
        await expect(home.sidebar.brandsPanel).toBeVisible();
    });

    test ('Home-05 : hovering reveals overlay add-to-cart', async ({ home }) => {
        await home.open('./');
        const card = home.featuredProducts.first();
        await card.hover();
        await expect(card.locator('.product-overlay .add-to-cart')).toBeVisible();
    });

    test ('Home-06 : add to cart featured overlay', async ({ home, products }) => {
        await home.open('./');
        await home.addFeaturedProductToCart(0);
        await expect(products.cartModal.container).toBeVisible();
    }); 

    test('HOME-07: View Product opens the product details', async ({ home, products, productdetails }) => {
        await home.open('/');
        await products.viewProduct(0);
        await expect(productdetails.productName).toBeVisible();
    });

    test ('Home-08 : Product Name and Price are visible in product details', async ({ home, products, productdetails }) => {
        await home.open('./');
        await products.viewProduct(0);
        await expect(productdetails.productName).toBeVisible();
        await expect(productdetails.price.first()).toBeVisible();
    });

    test ('Home-09 : Quantity can be set and Add to Cart works in product details', async ({ home, products, productdetails }) => {
        await home.open('./');
        await products.viewProduct(0);
        await productdetails.setQuantity(3);
        await productdetails.addToCart(false);
        await expect(products.cartModal.container).toBeVisible();
    });

    test ('Home-10 : Submit Review works in product details', async ({ home, products, productdetails }) => {
        await home.open('./');
        await products.viewProduct(0);
        await productdetails.scrollTo(productdetails.writeReviewText);
        await productdetails.writeReviewText.click();
        await productdetails.reviewNameInput.fill('Test User');
        await productdetails.reviewEmailInput.fill('testengg01@gmail.com');
        await productdetails.reviewTextArea.fill('This is a test review');
        await productdetails.reviewSubmitButton.click();
        await expect(productdetails.reviewSuccessMessage).toBeVisible();
    });

    test ('Home-11 : categery, availability, condition and brand are visible in product details', async ({ home, products, productdetails }) => {
        await home.open('./');
        await products.viewProduct(0);
        await expect(productdetails.category).toBeVisible();
        await expect(productdetails.availability).toBeVisible();
        await expect(productdetails.condition).toBeVisible();
        await expect(productdetails.brand).toBeVisible();
    });

    test ('Home-12 : nevigating detectly by product id opens the product details', async ({ home, productdetails }) => {
        await home.open('./');
        await productdetails.open(2);
        await expect(productdetails.productName).toBeVisible();
    });

});
