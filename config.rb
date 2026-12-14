# Activate and configure extensions
# https://middlemanapp.com/advanced/configuration/#configuring-extensions

activate :autoprefixer do |prefix|
  prefix.browsers = "last 2 versions"
end

# Layouts
# https://middlemanapp.com/basics/layouts/

# Per-page layout changes
page '/*.xml', layout: false
page '/*.json', layout: false
page '/*.txt', layout: false

# With alternative layout
# page '/path/to/file.html', layout: 'other_layout'

# Proxy pages
# https://middlemanapp.com/advanced/dynamic-pages/

# proxy(
#   '/this-page-has-no-template.html',
#   '/template-file.html',
#   locals: {
#     which_fake_page: 'Rendering a fake page with a local variable'
#   },
# )

# Helpers
# Methods defined in the helpers block are available in templates
# https://middlemanapp.com/basics/helper-methods/

helpers do
  PROJECT_IMAGE_EXTENSIONS = %w[.png .jpg .jpeg .gif .webp].freeze

  def project_images(folder)
    folder_path = File.join(app.root, "source", "images", folder)
    return ["projects/placeholder.png"] unless File.directory?(folder_path)

    images = Dir.children(folder_path).filter_map do |name|
      path = File.join(folder_path, name)
      next unless File.file?(path)
      next unless PROJECT_IMAGE_EXTENSIONS.include?(File.extname(name).downcase)

      File.join(folder, name)
    end

    images.sort_by! do |img|
      name = File.basename(img)
      placeholder = name.match?(/\A1\.(png|jpe?g|gif|webp)\z/i)
      [placeholder ? 1 : 0, name.downcase]
    end
    images.empty? ? ["projects/placeholder.png"] : images
  end

  def project_image_url(relative_path)
    "/images/#{relative_path.split('/').map { |segment| ::Rack::Utils.escape_path(segment) }.join('/')}"
  end

  def preview_project_image(folder)
    project_image_url(project_images(folder).first)
  end

  def projects_modal_data
    data.projects.map do |project|
      {
        name: project.name,
        description: project.description,
        highlights: project.highlights.to_a,
        tags: project.tags.to_a,
        github: project.github,
        url: project.url,
        links: project.links.to_a.map { |link|
          {label: link.label, url: link.url, icon: link.icon, primary: link.primary == true}
        },
        online: project.online?,
        images: project_images(project.image).map { |img| project_image_url(img) }
      }
    end
  end
end

# Build-specific configuration
# https://middlemanapp.com/advanced/configuration/#environment-specific-settings

# configure :build do
#   activate :minify_css
#   activate :minify_javascript
# end
